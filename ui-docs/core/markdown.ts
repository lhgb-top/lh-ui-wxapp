/**
 * 风默文学 · Mini Markdown 渲染器（子集，零依赖）
 *
 * 背景：公告 content 与博客 contentMd 都以 Markdown 为权威存储格式（管理端
 * md-editor-v3 产出），门户前端用 marked 客户端渲染；小程序无 md 渲染能力，
 * 需将 md 源转成 rich-text 可识别的 HTML 字符串（rich-text 原生只吃 HTML）。
 *
 * 安全口径（与 portal 的 marked+DOMPurify 对齐，md 源按不可信处理）：
 *   - 所有文本先 HTML 转义（& < > "），原始 HTML 标签按字面文本展示，
 *     绝不作为标签回灌（rich-text 本身也不执行脚本，双保险）
 *   - 链接协议白名单 http/https/mailto，其余（含 javascript:）去链接保留文案
 *   - 代码块内容不做行内解析，整段转义
 *
 * 支持的子集（覆盖公告/文章常用排版，md-editor-v3 常规输出）：
 *   块级：代码围栏、h1-h6、hr、blockquote、无序/有序列表、GFM 表格、段落
 *   行内：code、strong、em、del、a、img
 *   不支持：脚注、嵌套引用、语法高亮（文体场景不需要）
 *
 * 表格（GFM 子集，2026-11-04 增补）：首行表头 + 第二行 `| --- |` 分隔行确认，
 * 后续 `|` 行为数据行；分隔行的 `:` 对齐标记解析后忽略（rich-text 属性白名单
 * 不可靠，统一左对齐）。非确认的 `|` 行按原段落文本流回退，旧内容零影响。
 */

/** HTML 转义：所有进入 rich-text 的文本都必须先过这一道 */
function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

/** 链接协议白名单校验：只放行 http(s)/mailto/站内相对路径，其余（含 javascript:）去链接保留文案 */
function isSafeUrl(url: string): boolean {
  const trimmed = url.trim().toLowerCase()
  return /^(https?:\/\/|mailto:)/.test(trimmed) || trimmed.startsWith('/')
}

/** 行内标记解析（在已转义的文本上做替换；标记符号 ASCII 不受转义影响） */
function parseInline(escaped: string): string {
  let out = escaped

  // 行内代码 `x`（先处理，避免内部被其它规则二次解析）
  out = out.replace(/`([^`\n]+)`/g, (_m, code: string) => `<code>${code}</code>`)

  // 图片 ![alt](src)（先于链接，避免被链接规则吞掉方括号）
  out = out.replace(/!\[([^\]]*)\]\(([^)\s]+)\)/g, (_m, alt: string, src: string) => {
    if (!isSafeUrl(src)) return escapeHtml(alt || '')
    return `<img src="${src.trim()}" alt="${escapeHtml(alt || '')}" />`
  })

  // 链接 [text](url)
  out = out.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_m, text: string, url: string) => {
    if (!isSafeUrl(url)) return text
    return `<a href="${url.trim()}">${text}</a>`
  })

  // 加粗 **x** / __x__（先于斜体，避免 ** 被 * 规则拆开）
  out = out.replace(/\*\*([^*\n]+)\*\*/g, '<strong>$1</strong>')
  out = out.replace(/__([^_\n]+)__/g, '<strong>$1</strong>')

  // 斜体 *x* / _x_
  out = out.replace(/(^|[^*])\*([^*\n]+)\*(?!\*)/g, '$1<em>$2</em>')
  out = out.replace(/(^|[^_])_([^_\n]+)_(?!_)/g, '$1<em>$2</em>')

  // 删除线 ~~x~~
  out = out.replace(/~~([^~\n]+)~~/g, '<del>$1</del>')

  return out
}

interface MdBlock {
  kind: 'code' | 'heading' | 'hr' | 'quote' | 'ul' | 'ol' | 'table' | 'p'
  level?: number
  text: string
}

/** GFM 分隔行判定：`| --- | :---: |` 形态，每个单元格是可选冒号包裹的连字符 */
function isTableSeparator(line: string): boolean {
  const cells = line.trim().replace(/^\|/, '').replace(/\|$/, '').split('|')
  return cells.length > 0 && cells.every((c) => /^\s*:?-+:?\s*$/.test(c))
}

/** 表格行拆单元格：去首尾 `|` 后按 `|` 分割、去空白（子集不处理转义 `\|`） */
function splitTableCells(line: string): string[] {
  return line.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map((c) => c.trim())
}

/** 逐行分块：识别块级结构，连续同类型行合并 */
function splitBlocks(md: string): MdBlock[] {
  const blocks: MdBlock[] = []
  const lines = md.replace(/\r\n/g, '\n').split('\n')
  let inCode = false
  let codeBuf: string[] = []
  let paraBuf: string[] = []
  let quoteBuf: string[] = []
  let ulBuf: string[] = []
  let olBuf: string[] = []
  let tableBuf: string[] = []
  let tableConfirmed = false

  const flushPara = (): void => {
    if (paraBuf.length) {
      blocks.push({ kind: 'p', text: paraBuf.join('\n') })
      paraBuf = []
    }
  }
  const flushQuote = (): void => {
    if (quoteBuf.length) {
      blocks.push({ kind: 'quote', text: quoteBuf.join('\n') })
      quoteBuf = []
    }
  }
  const flushUl = (): void => {
    if (ulBuf.length) {
      blocks.push({ kind: 'ul', text: ulBuf.join('\n') })
      ulBuf = []
    }
  }
  const flushOl = (): void => {
    if (olBuf.length) {
      blocks.push({ kind: 'ol', text: olBuf.join('\n') })
      olBuf = []
    }
  }
  /** 未决表格结算：已确认输出 table 块；未确认的 | 行回落为段落文本（旧内容兼容） */
  const flushTable = (): void => {
    if (!tableBuf.length) return
    if (tableConfirmed) {
      blocks.push({ kind: 'table', text: tableBuf.join('\n') })
    } else {
      paraBuf.push(...tableBuf)
    }
    tableBuf = []
    tableConfirmed = false
  }
  const flushAllInline = (): void => {
    flushTable()
    flushPara()
    flushQuote()
    flushUl()
    flushOl()
  }

  for (const raw of lines) {
    const line = raw.replace(/\s+$/, '')

    // 代码围栏：``` 或 ~~~ 开头
    if (/^```|^~~~/.test(line)) {
      if (inCode) {
        blocks.push({ kind: 'code', text: codeBuf.join('\n') })
        codeBuf = []
        inCode = false
      } else {
        flushAllInline()
        inCode = true
      }
      continue
    }
    if (inCode) {
      codeBuf.push(raw)
      continue
    }

    // 空行：段落边界
    if (!line.trim()) {
      flushAllInline()
      continue
    }

    // GFM 表格：| 开头行收集，第二行分隔行（| --- |）确认
    if (/^\s*\|/.test(line)) {
      if (tableBuf.length === 0) {
        flushPara()
        flushQuote()
        flushUl()
        flushOl()
      }
      if (tableBuf.length === 1 && !tableConfirmed && isTableSeparator(line)) {
        tableConfirmed = true
      }
      tableBuf.push(line)
      continue
    }
    // 非 | 行：结算未决表格（未确认回落段落 / 已确认输出 table 块）
    flushTable()

    // 标题 #~######
    const heading = /^(#{1,6})\s+(.*)$/.exec(line)
    if (heading) {
      flushAllInline()
      blocks.push({ kind: 'heading', level: heading[1].length, text: heading[2] })
      continue
    }

    // 分隔线 --- / *** / ___（≥3 个）
    if (/^(-{3,}|\*{3,}|_{3,})\s*$/.test(line)) {
      flushAllInline()
      blocks.push({ kind: 'hr', text: '' })
      continue
    }

    // 引用 >
    const quote = /^>\s?(.*)$/.exec(line)
    if (quote) {
      flushPara()
      flushUl()
      flushOl()
      quoteBuf.push(quote[1])
      continue
    }
    flushQuote()

    // 无序列表 - / * / +（空格后须有内容，与 hr 的 * 已分流）
    const ul = /^[-*+]\s+(.*)$/.exec(line)
    if (ul) {
      flushPara()
      flushOl()
      ulBuf.push(ul[1])
      continue
    }
    flushUl()

    // 有序列表 1. / 1)
    const ol = /^\d+[.)]\s+(.*)$/.exec(line)
    if (ol) {
      flushPara()
      olBuf.push(ol[1])
      continue
    }
    flushOl()

    paraBuf.push(line)
  }
  // 收尾
  if (inCode) blocks.push({ kind: 'code', text: codeBuf.join('\n') })
  flushAllInline()

  return blocks
}

/**
 * Markdown → HTML 字符串（喂 rich-text nodes）。
 * 空输入返回空串（调用方据此隐藏正文段）。
 */
export function lhMdToHtml(md: string): string {
  if (!md || !md.trim()) return ''
  const blocks = splitBlocks(md)
  const parts: string[] = []

  for (const block of blocks) {
    switch (block.kind) {
      case 'code':
        parts.push(`<pre><code>${escapeHtml(block.text)}</code></pre>`)
        break
      case 'heading': {
        const tag = `h${Math.min(block.level || 1, 6)}`
        parts.push(`<${tag}>${parseInline(escapeHtml(block.text))}</${tag}>`)
        break
      }
      case 'hr':
        parts.push('<hr />')
        break
      case 'table': {
        // 结构：lines[0] 表头、lines[1] 分隔行（对齐标记忽略，统一左对齐）、lines[2+] 数据行
        const lines = block.text.split('\n')
        const rows = lines.slice(2)
        const thead = `<thead><tr>${splitTableCells(lines[0])
          .map((c) => `<th>${parseInline(escapeHtml(c))}</th>`)
          .join('')}</tr></thead>`
        const tbody = `<tbody>${rows
          .map((r) => `<tr>${splitTableCells(r).map((c) => `<td>${parseInline(escapeHtml(c))}</td>`).join('')}</tr>`)
          .join('')}</tbody>`
        parts.push(`<table>${thead}${tbody}</table>`)
        break
      }
      case 'quote':
        parts.push(`<blockquote>${parseInline(escapeHtml(block.text)).replace(/\n/g, '<br />')}</blockquote>`)
        break
      case 'ul': {
        const items = block.text.split('\n').map((t) => `<li>${parseInline(escapeHtml(t))}</li>`)
        parts.push(`<ul>${items.join('')}</ul>`)
        break
      }
      case 'ol': {
        const items = block.text.split('\n').map((t) => `<li>${parseInline(escapeHtml(t))}</li>`)
        parts.push(`<ol>${items.join('')}</ol>`)
        break
      }
      default:
        parts.push(`<p>${parseInline(escapeHtml(block.text)).replace(/\n/g, '<br />')}</p>`)
    }
  }
  return parts.join('')
}

/** Markdown → 纯文本（剥离标记符号，供无样式/摘要场景） */
export function lhMdToPlain(md: string): string {
  if (!md) return ''
  return md
    .replace(/\r\n/g, '\n')
    .replace(/```[\s\S]*?```/g, (m) => m.replace(/```\w*\n?/g, '').trim())
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/\[([^\]]+)\]\(([^)]*)\)/g, '$1($2)')
    .replace(/`([^`\n]+)`/g, '$1')
    .replace(/\*\*([^*\n]+)\*\*/g, '$1')
    .replace(/__([^_\n]+)__/g, '$1')
    .replace(/\*([^*\n]+)\*/g, '$1')
    .replace(/_([^_\n]+)_/g, '$1')
    .replace(/~~([^~\n]+)~~/g, '$1')
    .split('\n')
    .map((l) => {
      // GFM 表格：分隔行删除，数据行竖线转空格保留单元格文本
      if (/^\s*\|/.test(l)) {
        return isTableSeparator(l) ? '' : l.replace(/\|/g, ' ').trim()
      }
      return l.replace(/^[ \t]*[*_~>#-]+\s*/, '').trim()
    })
    .filter(Boolean)
    .join('\n')
}
