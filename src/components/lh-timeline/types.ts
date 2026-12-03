/**
 * lh-timeline 属性与事件的对外类型（消费 share core timeline 契约）
 */
export { getTimelineClasses, buildTimelineItemPositions, LH_TIMELINE_DEFAULTS } from './logic'
export type { LhTimelineProps } from './logic'
export type {
  LhTimelineMode,
  LhTimelineType,
  LhTimelineItemState,
} from '@lh-ui/share/lib/core/timeline/types'
