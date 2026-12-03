/**
 * lh-menu 属性与事件的对外类型（消费 share core menu 契约）
 */
export type { LhMenuProps } from './logic'
export {
  getMenuClasses,
  isSubMenuOpen,
  toggleMenuOpeneds,
  LH_MENU_DEFAULTS,
} from './logic'
export type { LhMenuMode } from '@lh-ui/share/lib/core/menu/types'
