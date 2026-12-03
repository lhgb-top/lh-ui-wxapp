/**
 * lh-menu-item-group 组件逻辑胶水（引 share core/menu 纯函数）
 *
 * 【契约】纯展示型分组：标题 + 组内列表容器，不含任何状态（分组语义由
 * share styles 的 .lh-menu-item-group / __title / __list 承载，类名真源
 * getMenuItemGroupClassNames 在 share core）。
 */
import { getMenuItemGroupClassNames } from '@lh-ui/share/lib/core/menu/logic'

export const LH_MENU_ITEM_GROUP_DEFAULTS = {
  title: '',
}

export type { LhMenuItemGroupProps } from './types'

/** 分组根类名（share core 真源：lh-menu-item-group） */
export function getMenuItemGroupClasses(): string[] {
  return getMenuItemGroupClassNames()
}
