/**
 * lh-highlight 组件逻辑胶水（引 share core/highlight 纯函数）
 *
 * 分段 / 命中计数 / 类名 / 无障碍标签真源在 share core/highlight（core 单测
 * 唯一一份在 share 仓）；本层只做视图状态映射——wxml 无法调函数，分段序列
 *（segments）在此预算好后由 setData 直传模板渲染。无事件、无内部态。
 */
import {
  countHighlightHits,
  getHighlightAria,
  getHighlightClassNames,
  splitByKeywords,
  truncateHighlightContent,
} from '@lh-ui/share/lib/core/highlight/logic'
import type { LhHighlightProps, LhHighlightSegment } from './types'

export type { LhHighlightProps, LhHighlightSegment } from './types'

/** 根视图状态（wxml 绑定；索引签名供 setData 直传） */
export interface LhHighlightViewState {
  [key: string]: unknown
  /** 分段序列（命中段带 markClass / markStyle，普通段纯文本） */
  segments: LhHighlightSegment[]
  /** 根类名（lh-highlight [--plain]） */
  classes: string[]
  /** 无障碍标签（自定义优先 / 展示内容前 40 字摘要兜底） */
  ariaLabel: string
}

/**
 * 构建根视图状态：分段序列 / 根类名 / 无障碍标签。
 *
 * 命中段 markClass = 'lh-highlight__mark' + 使用方自定义类名（highlight-class
 * 透传）；普通段 markClass / markStyle 均为空串，模板按纯文本渲染。
 * 无命中时根类名追加 --plain 修饰（占位修饰，供使用方区分「无命中」态）。
 */
export function createLhHighlightViewState(props: LhHighlightProps): LhHighlightViewState {
  const content = props.content ?? ''
  const caseSensitive = props.caseSensitive ?? false
  // share core 契约：maxLength 为 number | undefined（null / 未传均不截断）
  const maxLength = props.maxLength ?? undefined

  // 截断由 splitByKeywords 内部统一执行（避免二次截断：预截断后的省略号
  // 会把内容顶过 maxLength 再次触发截断）；displayContent 仅用于无障碍摘要
  const raw = splitByKeywords(content, props.keywords ?? [], {
    caseSensitive,
    maxLength,
  })
  const displayContent = truncateHighlightContent(content, maxLength)

  const extraClass = (props.highlightClass ?? '').trim()
  const markStyle = (props.highlightStyle ?? '').trim()

  const segments: LhHighlightSegment[] = raw.map((seg, i) =>
    seg.hit
      ? {
          key: `seg-${i}`,
          text: seg.text,
          hit: true,
          markClass: extraClass ? `lh-highlight__mark ${extraClass}` : 'lh-highlight__mark',
          markStyle,
        }
      : {
          key: `seg-${i}`,
          text: seg.text,
          hit: false,
          markClass: '',
          markStyle: '',
        },
  )

  const hasHits = countHighlightHits(raw) > 0

  return {
    segments,
    classes: getHighlightClassNames({ hasHits }),
    ariaLabel: getHighlightAria(props.highlightLabel, displayContent),
  }
}
