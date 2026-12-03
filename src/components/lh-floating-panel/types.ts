/**
 * lh-floating-panel 组件类型（消费 share core/floating-panel 的契约语义）
 *
 * 平台差异（登记）：本端 root 节点 position: fixed 由 share styles
 * `.lh-floating-panel` 提供（bottom: 0、left/right: 0），高度由内联 style
 * 承载（吸附档位的 px，拖拽中叠加 --dragging 关闭过渡跟手）。触控拖拽
 * 只有 touch 事件（web 端为 pointer），touches[0].clientY 经 share
 * computeDragHeight 换算面板高度；wxml 无法调函数，档位高度 / 类名 /
 * 无障碍标签由 logic 层 createLhFloatingPanelViewState 预算后直传模板。
 */
import type { LhFloatingPanelAnchor } from '@lh-ui/share/lib/core/floating-panel/types'

/** FloatingPanel Props（与 plus / uniapp 同构；wxapp props 可选即未传） */
export interface LhFloatingPanelProps {
  /** 吸附高度数组（数值 px 或 '百分比' 字符串；默认 [60, '40%']，logic 层回退） */
  anchors?: LhFloatingPanelAnchor[]
  /** 当前吸附档位下标（受控；默认 0） */
  modelValue?: number | null
  /** 内容区可拖拽（默认 true；false 时仅头部把手区可拖） */
  contentDraggable?: boolean
  /** 底部安全区留白（默认 true） */
  safeAreaInsetBottom?: boolean
  /** 禁用拖拽（默认 false） */
  disabled?: boolean
}

/**
 * 默认值（properties 与单测的对齐基准，与 share
 * LH_FLOATING_PANEL_DEFAULTS 同值；anchors 默认 [] 由 logic 层
 * normalizeAnchors 回退为 [60, '40%']）。
 */
export const LH_FLOATING_PANEL_DEFAULTS: {
  anchors: LhFloatingPanelAnchor[]
  modelValue: number
  contentDraggable: boolean
  safeAreaInsetBottom: boolean
  disabled: boolean
} = {
  anchors: [],
  modelValue: 0,
  contentDraggable: true,
  safeAreaInsetBottom: true,
  disabled: false,
}
