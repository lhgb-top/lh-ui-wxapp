/**
 * lh-ui · docsui：md 分块渲染
 *
 * 微信 rich-text 会折叠连续空白/换行，代码块走 rich-text 必然丢格式且内部
 * 滚动不可靠。故文档 introMd 按 ``` 围栏分块：叙述块仍走 rich-text，
 * 代码块抽出为纯文本，由页面用 scroll-view(scroll-x) + text(white-space:pre)
 * 原生渲染——格式保留可靠，窄屏横向滚动为平台级能力。
 */

import { lhMdToHtml } from '../../core/markdown'

export interface LhMdChunk {
  /** wx:key 用 */
  idx: number
  /** md：lhMdToHtml 后的 html；code：代码原文（保留缩进换行） */
  kind: 'md' | 'code'
  value: string
}

export function lhSplitMdChunks(md: string): LhMdChunk[] {
  const lines = md.replace(/\r\n/g, '\n').split('\n')
  const chunks: LhMdChunk[] = []
  let mdBuf: string[] = []
  let codeBuf: string[] = []
  let inCode = false

  const flushMd = (): void => {
    if (!mdBuf.length) return
    const html = lhMdToHtml(mdBuf.join('\n'))
    if (html) chunks.push({ idx: chunks.length, kind: 'md', value: html })
    mdBuf = []
  }

  for (const line of lines) {
    if (/^```/.test(line.trim())) {
      if (inCode) {
        chunks.push({ idx: chunks.length, kind: 'code', value: codeBuf.join('\n') })
        codeBuf = []
        inCode = false
      } else {
        flushMd()
        inCode = true
      }
      continue
    }
    if (inCode) codeBuf.push(line)
    else mdBuf.push(line)
  }
  if (inCode && codeBuf.length) {
    chunks.push({ idx: chunks.length, kind: 'code', value: codeBuf.join('\n') })
  }
  flushMd()
  return chunks
}
