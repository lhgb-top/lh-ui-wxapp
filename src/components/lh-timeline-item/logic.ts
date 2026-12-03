/**
 * lh-timeline-item 组件逻辑胶水（引 share core 纯函数）
 *
 * 【契约】与 plus / uniapp 的 TimelineItem props 对齐：timestamp / type /
 * hollow。share 的 getTimelineItemClassNames 是真源。side / isLast / mode
 * 由父容器 lh-timeline 经 relations 下发（无父容器时默认 left 侧、非末项）。
 */
import { getTimelineItemClassNames } from '@lh-ui/share/lib/core/timeline/logic'
import type { LhTimelineMode, LhTimelineType } from '@lh-ui/share/lib/core/timeline/types'

/** timeline-item 组件的属性 */
export interface LhTimelineItemProps {
  /** 时间戳（节点上方/侧边的时间文案） */
  timestamp: string
  /** 节点语义类型（primary / success / warning / danger） */
  type: LhTimelineType | undefined
  /** 空心节点 */
  hollow: boolean
}

/** 默认值与 plus 的 withDefaults 一致（type 可选语义：undefined 即默认主色节点） */
export const LH_TIMELINE_ITEM_DEFAULTS: LhTimelineItemProps = {
  timestamp: '',
  type: undefined,
  hollow: false,
}

/** 父容器下发的位置参数（无父容器时的兜底默认） */
export interface LhTimelineItemPosition {
  side: 'left' | 'right'
  isLast: boolean
  mode: LhTimelineMode
}

export const LH_TIMELINE_ITEM_POSITION_DEFAULTS: LhTimelineItemPosition = {
  side: 'left',
  isLast: false,
  mode: 'left',
}

/** 节点 class 列表（share 真源 + 父容器下发的位置参数） */
export function getTimelineItemClasses(
  props: LhTimelineItemProps,
  position: LhTimelineItemPosition,
): string[] {
  return getTimelineItemClassNames({
    type: props.type,
    hollow: props.hollow,
    side: position.side,
    isLast: position.isLast,
  })
}
