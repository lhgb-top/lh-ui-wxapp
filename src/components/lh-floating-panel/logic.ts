/**
 * lh-floating-panel 组件逻辑胶水（引 share core/floating-panel 纯函数）
 *
 * 【契约】share `core/floating-panel` 是跨端真源：锚点换算
 * （normalizeAnchors：百分比按视口高换算 px + 升序去重，空列表回退
 * 默认 [60, '40%']）、最近锚点吸附（nearestAnchorIndex / resolveSnapIndex）、
 * 高度钳制（clampPanelHeight）、拖拽换算（computeDragHeight）、档位取高
 * （anchorHeightAt）、类名（getFloatingPanelClassNames /
 * getContentDraggableClass）、无障碍标签（getFloatingPanelAria）、
 * props 契约归一（resolveFloatingPanelProps）全在 share logic。
 * 本层只做视图状态映射：端侧 props + 视口高度 + 拖拽态 → 类名 /
 * 面板高度 / 无障碍标签（wxml 无法调函数，由 setData 直传模板）。
 *
 * 【端内差异（登记）】拖拽会话态（起点 y / 起点档位）为组件内部态，
 * 不进 share（纯函数消费 startHeight / startY 即可）；视口高度由组件层
 * 经 wx.getSystemInfoSync().windowHeight 度量后透传本层。
 */
import {
  anchorHeightAt,
  getContentDraggableClass,
  getFloatingPanelAria,
  getFloatingPanelClassNames,
  normalizeAnchors,
  resolveFloatingPanelProps,
  resolveSnapIndex,
} from '@lh-ui/share/lib/core/floating-panel/logic'
import type {
  LhFloatingPanelAnchor,
  LhFloatingPanelProps as LhFloatingPanelShareProps,
} from '@lh-ui/share/lib/core/floating-panel/types'
import type { LhFloatingPanelProps } from './types'
import { LH_FLOATING_PANEL_DEFAULTS } from './types'

export type { LhFloatingPanelProps } from './types'

/** 拖拽修饰类（share styles 的 --dragging：关闭高度过渡跟手） */
const LH_FLOATING_PANEL_DRAGGING_CLASS = 'lh-floating-panel--dragging'
/** 安全区修饰类（share styles 的 --safe-area：底部 safe-area 留白） */
const LH_FLOATING_PANEL_SAFE_AREA_CLASS = 'lh-floating-panel--safe-area'

/**
 * 端侧 props → share 契约归一：properties 声明 type: null 的 model-value
 * 允许 null 透传，share 契约为 number | undefined，null 统一转 undefined
 * （share 层 ?? 归一）。
 */
function propsToShare(props: LhFloatingPanelProps): LhFloatingPanelShareProps {
  const { modelValue, ...rest } = props
  return { ...rest, modelValue: modelValue ?? undefined }
}

/** 根视图状态（wxml 绑定；索引签名供 setData 直传） */
export interface LhFloatingPanelViewState {
  [key: string]: unknown
  /** 根类名（lh-floating-panel [--disabled] [--content-draggable] [--safe-area] [--dragging]） */
  classes: string[]
  /** 面板高度 px（内联 style 承载；受控档位或拖拽中高度） */
  panelHeight: number
  /** 无障碍标签（兜底「悬浮面板 第 i / N 档」） */
  ariaLabel: string
}

/** 锚点归一（share normalizeAnchors：百分比换算 + 升序去重 + 空列表回退默认） */
export function buildAnchors(
  props: LhFloatingPanelProps,
  viewportHeight: number,
): { px: number[]; raw: LhFloatingPanelAnchor[] } {
  return normalizeAnchors(props.anchors ?? [], viewportHeight)
}

/**
 * 构建根视图状态：类名 / 面板高度 / 无障碍标签。
 *
 * 面板高度 = anchorHeightAt(modelValue, pxAnchors)（受控优先：外部
 * model-value 变化即重算高度）；拖拽中（dragging=true）时类名叠加
 * --dragging 关闭过渡，面板高度由组件层跟手 setData 直传。
 */
export function createLhFloatingPanelViewState(
  props: LhFloatingPanelProps,
  pxAnchors: number[],
  options: { dragging?: boolean; dragHeight?: number } = {},
): LhFloatingPanelViewState {
  const { dragging = false, dragHeight } = options
  // share 契约归一（contentDraggable / safeAreaInsetBottom / disabled 缺省取默认）
  const resolved = resolveFloatingPanelProps(propsToShare(props))
  const index = normalizeModelIndex(props.modelValue, pxAnchors.length)
  const panelHeight =
    dragging && typeof dragHeight === 'number'
      ? dragHeight
      : anchorHeightAt(index, pxAnchors)

  const classes = [...getFloatingPanelClassNames({ disabled: resolved.disabled })]
  const draggableClass = getContentDraggableClass(resolved.contentDraggable)
  if (draggableClass && !classes.includes(draggableClass)) classes.push(draggableClass)
  if (resolved.safeAreaInsetBottom) {
    classes.push(LH_FLOATING_PANEL_SAFE_AREA_CLASS)
  }
  if (dragging) classes.push(LH_FLOATING_PANEL_DRAGGING_CLASS)

  return {
    classes,
    panelHeight,
    ariaLabel: getFloatingPanelAria(undefined, index, pxAnchors.length),
  }
}

/**
 * 受控档位下标归一：非有限值 / 越界回退 0（锚点列表为空时恒 0，
 * 与 share anchorHeightAt 空表兜底 0 同口径）。
 */
export function normalizeModelIndex(modelValue: number | null | undefined, total: number): number {
  const raw = typeof modelValue === 'number' ? modelValue : LH_FLOATING_PANEL_DEFAULTS.modelValue
  if (!Number.isFinite(raw)) return 0
  if (total <= 0) return 0
  return Math.min(Math.max(raw, 0), total - 1)
}

/**
 * 松手吸附：拖拽高度 → 最近锚点下标（share resolveSnapIndex）。
 *
 * 返回 { index, height }：index 回写受控 modelValue（triggerEvent
 * update:model-value / change），height 广播 heightChange。
 */
export function resolveSnap(
  dragHeight: number,
  pxAnchors: number[],
): { index: number; height: number } {
  const index = resolveSnapIndex(dragHeight, pxAnchors)
  return { index, height: anchorHeightAt(index, pxAnchors) }
}
