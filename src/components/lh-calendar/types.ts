/**
 * lh-calendar 属性与事件的对外类型（消费 share core calendar 契约）
 */
export type {
  LhCalendarProps,
  LhCalendarDayCell,
  LhCalendarPanelView,
} from './logic'
export {
  LH_CALENDAR_DEFAULTS,
  LH_CALENDAR_WEEKDAYS,
  buildCalendarPanels,
  computeSelection,
  getCalendarClasses,
  getCalendarPlaceholder,
  getPanelTitle,
  getSelectionText,
} from './logic'
export type { LhCalendarRange, LhCalendarSelection } from '@lh-ui/share/lib/core/calendar/types'
