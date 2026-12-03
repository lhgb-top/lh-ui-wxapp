/**
 * ui-docs 核心模块 · 依赖闭包扫描（check-lh-ui.cjs 与 gen-docsapp.cjs 共享）
 *
 * 扫描模块 {components,docsui} 下全部 .ts 的 import 与 .wxss 的 @import，
 * 递归跟随，得到「模块运行所需的文件闭包」。docsapp 是生成产物，不在扫描范围内。
 *
 * 布局识别见 lh-ui-paths.cjs：模块在 wxapp 真源位于 ui-docs/，在宿主同步副本
 * 位于 lh-ui/。自包含后 externalFiles 应为空（零外部文件依赖即机器边界）。
 *
 * 约定：import 不带扩展名时按 .ts 解析（与 tsc module CommonJS 一致）；
 * '@xxx/yyy' 这类 npm 说明符另行收集为 npm 依赖。
 */

'use strict'

const fs = require('fs')
const path = require('path')

const { SHELL_ROOT, MODULE_DIR, mRel } = require('./lh-ui-paths.cjs')

const MODULE_ROOTS = [mRel('lh-ui/components'), mRel('lh-ui/docsui')]
const GENERATED = mRel('lh-ui/docsapp/')

const FROM_RE = /from\s*['"]([^'"]+)['"]/g
const REQUIRE_RE = /require\s*\(\s*['"]([^'"]+)['"]\s*\)/g
const WXSS_IMPORT_RE = /@import\s*['"]([^'"]+)['"]/g

function toPosix(p) {
  return p.split(path.sep).join('/')
}

/** 递归收集目录下指定后缀文件 */
function walkFiles(dir, exts, acc = []) {
  if (!fs.existsSync(dir)) return acc
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) walkFiles(full, exts, acc)
    else if (exts.some((e) => entry.name.endsWith(e))) acc.push(full)
  }
  return acc
}

/** 相对说明符解析（自动补 .ts 扩展）；npm 说明符返回 null */
function resolveSpecifier(fromFile, spec) {
  if (!spec.startsWith('.')) return null
  let target = path.resolve(path.dirname(fromFile), spec)
  if (fs.existsSync(target) && fs.statSync(target).isFile()) return target
  for (const ext of ['.ts', '.js']) {
    if (fs.existsSync(target + ext)) return target + ext
  }
  return null
}

/** 剥注释（单行斜杠与块注释）——注释里出现的 `from '...'` 示例不得被当成真实依赖 */
function stripComments(src) {
  return src
    .replace(/\/\*[\s\S]*?\*\//g, ' ')
    .replace(/\/\/.*$/gm, ' ')
}

/**
 * 扫描模块依赖闭包。
 * @param {string} projectRoot 工程根（默认 SHELL_ROOT，双布局自动识别）
 * @returns {{moduleFiles: string[], externalFiles: string[], npmSpecifiers: string[]}}
 *   工程内相对路径（posix），moduleFiles 为模块内文件，externalFiles 为
 *   模块外但工程内的文件（自包含契约下应为空）
 */
function scanLhUiClosure(projectRoot = SHELL_ROOT) {
  const moduleFiles = new Set()
  const externalFiles = new Set()
  const npmSpecifiers = new Set()
  const visited = new Set()
  const queue = []

  const classify = (abs) => {
    const rel = toPosix(path.relative(projectRoot, abs))
    if (rel.startsWith('..')) return { kind: 'outside', rel }
    if (rel.startsWith(MODULE_DIR + '/') && !rel.startsWith(GENERATED)) return { kind: 'module', rel }
    return { kind: 'external', rel }
  }

  const enqueue = (abs) => {
    if (visited.has(abs)) return
    visited.add(abs)
    const c = classify(abs)
    if (c.kind === 'outside') return
    if (c.kind === 'module') moduleFiles.add(c.rel)
    else externalFiles.add(c.rel)
    queue.push(abs)
  }

  for (const root of MODULE_ROOTS) {
    for (const f of walkFiles(path.join(projectRoot, root), ['.ts', '.wxss'])) {
      const rel = toPosix(path.relative(projectRoot, f))
      if (rel.startsWith(GENERATED)) continue
      enqueue(f)
    }
  }

  /** 小程序绝对路径说明符（'/xxx' = 项目根相对）解析为工程内文件 */
  const resolveAbsolute = (spec) => {
    const target = path.join(projectRoot, spec)
    for (const ext of ['', '.ts', '.js']) {
      if (fs.existsSync(target + ext) && fs.statSync(target + ext).isFile()) return target + ext
    }
    return null
  }

  while (queue.length) {
    const file = queue.shift()
    const src = stripComments(fs.readFileSync(file, 'utf8'))
    const specs = []
    for (const m of src.matchAll(FROM_RE)) specs.push(m[1])
    for (const m of src.matchAll(REQUIRE_RE)) specs.push(m[1])
    for (const m of src.matchAll(WXSS_IMPORT_RE)) specs.push(m[1])
    for (const spec of specs) {
      if (spec.startsWith('/')) {
        // 小程序绝对路径（项目根相对，如 '/lh-ui/components/lh-icon/lh-icon'）
        const target = resolveAbsolute(spec)
        if (target) enqueue(target)
        continue
      }
      if (!spec.startsWith('.')) {
        // npm 包名（作用域包取前两段）
        const name = spec.startsWith('@') ? spec.split('/').slice(0, 2).join('/') : spec.split('/')[0]
        if (name) npmSpecifiers.add(name)
        continue
      }
      const target = resolveSpecifier(file, spec)
      if (target) enqueue(target)
    }
  }

  return {
    moduleFiles: [...moduleFiles].sort(),
    externalFiles: [...externalFiles].sort(),
    npmSpecifiers: [...npmSpecifiers].sort(),
  }
}

module.exports = { scanLhUiClosure, walkFiles, toPosix, extractSegment, segmentKeys, keyTree }

/**
 * 全文件键树（点路径集合）：按 2 空格缩进层级解析 default export 的对象结构，
 * 用于九语言全树一致性校验。仅识别 `key:` 形式的行（字符串/数组/数字值与
 * 嵌套对象统一当作节点），对 i18n/*.ts 这类手工维护的规整文件可靠。
 * 注释（//）剥离，引号内冒号不误判（键名仅 [A-Za-z0-9_]）；要求对象展开为
 * 多行写法（i18n 九份文件现状即如此）。
 */
function keyTree(src) {
  const keys = new Set()
  const stack = []
  for (const raw of src.split('\n')) {
    const line = raw.replace(/\/\/.*$/, '').trim()
    const m = line.match(/^([A-Za-z0-9_]+):\s*(\{?.*)$/)
    if (!m) continue
    const [, key, rest] = m
    const indent = raw.length - raw.replace(/^\s+/, '').length
    const depth = Math.round(indent / 2)
    // 按缩进对齐栈：indent=2 的顶层键 depth=1，栈应为空
    stack.length = Math.max(0, depth - 1)
    keys.add([...stack, key].join('.'))
    if (rest.trim().startsWith('{')) stack.push(key)
  }
  return keys
}

/** 行级花括号配对抽取 i18n 顶层段（check-lh-ui 键树校验与 gen-docsapp 段级裁剪共用）。
 *  剥离注释后按行计花括号：不追踪引号（法语注释撇号 d'en-tête 会破坏引号状态）；
 *  段内字符串的花括号均成对出现（如 '{count}'），净贡献为零。
 *  返回从段头 `  <seg>: {` 到闭合 `}` 的整段文本（行数组 join），失败返回 null */
function extractSegment(src, segName) {
  const lines = src.split('\n')
  const startIdx = lines.findIndex((l) => new RegExp(`^  ${segName}: \\{`).test(l))
  if (startIdx < 0) return null
  let depth = 0
  const collected = []
  for (let i = startIdx; i < lines.length; i++) {
    const stripped = lines[i].replace(/\/\*.*?\*\//g, '').replace(/\/\/.*$/, '')
    for (const ch of stripped) {
      if (ch === '{') depth++
      else if (ch === '}') depth--
    }
    collected.push(lines[i])
    if (depth <= 0 && i > startIdx) break
  }
  return depth === 0 ? collected.join('\n') : null
}

/** 段内键集合（4 空格缩进的二级键，如 uiDemo 段内的 compButton/groupBasic） */
function segmentKeys(segment) {
  const keys = new Set()
  for (const m of segment.matchAll(/^    ([A-Za-z0-9_]+):/gm)) keys.add(m[1])
  return keys
}
