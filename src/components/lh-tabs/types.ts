/**
 * lh-tabs / lh-tab-pane 属性与事件的对外类型（消费 share core tabs 契约）
 */
export {
  getTabHeadClasses,
  getTabsClasses,
  LH_TABS_DEFAULTS,
  resolveTabsActiveName,
} from './logic'
export type { LhTabsProps } from './logic'
export type {
  LhTabRecord,
  LhTabsPosition,
  LhTabsType,
} from '@lh-ui/share/lib/core/tabs/types'
