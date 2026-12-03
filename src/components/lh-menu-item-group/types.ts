/**
 * lh-menu-item-group 组件类型（消费 share core/menu 的分组语义）
 *
 * 【契约口径】wxapp 侧无 sx 快速布局契约（各端形态差异，见 lh-card 等同口径）。
 */

/** Menu 分组 Props（与 plus / uniapp 同构）：标题（也可用 title 插槽）+ 组内菜单项插槽 */
export interface LhMenuItemGroupProps {
  /** 分组标题 */
  title: string
}

export const LH_MENU_ITEM_GROUP_DEFAULTS: LhMenuItemGroupProps = {
  title: '',
}
