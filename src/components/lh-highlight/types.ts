/**
 * lh-highlight 组件类型（消费 share core/highlight 的换算语义）
 *
 * 平台差异（登记）：本端无平台特化——分段 / 命中 / 截断 / 无障碍标签全部
 * 复用 share core 纯函数；wxml 无法调函数，分段序列（segments）由 logic 层
 * createLhHighlightViewState 预算好后直传模板渲染。
 */

/** Highlight Props（与 plus / uniapp 同构；wxapp props 可选即未传） */
export interface LhHighlightProps {
  /** 文本内容 */
  content?: string
  /** 关键词（数组或单字符串两种形态兼容） */
  keywords?: string | string[]
  /** 大小写敏感（默认 false，命中比较走小写归一） */
  caseSensitive?: boolean
  /** 命中标记自定义类名（追加到 lh-highlight__mark 之后） */
  highlightClass?: string
  /** 命中标记自定义内联样式 */
  highlightStyle?: string
  /** 内容最大长度（超出截断并补省略号；null / 非正数表示不截断） */
  maxLength?: number | null
  /** 无障碍标签（未传取内容前 40 字摘要） */
  highlightLabel?: string
}

/** 命中段 / 普通段视图单元（wxml wx:for 直渲染） */
export interface LhHighlightSegment {
  /** 列表 key（索引生成，稳定唯一） */
  key: string
  /** 段文本（命中段保留原文大小写） */
  text: string
  /** 是否命中关键词 */
  hit: boolean
  /** 命中段为 'lh-highlight__mark' [+ 自定义类名]，普通段为空串 */
  markClass: string
  /** 命中段为自定义内联样式，普通段为空串 */
  markStyle: string
}

export const LH_HIGHLIGHT_DEFAULTS: Required<Pick<LhHighlightProps, 'caseSensitive'>> = {
  caseSensitive: false,
}
