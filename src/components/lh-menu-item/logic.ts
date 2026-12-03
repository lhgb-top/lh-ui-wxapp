/**
 * lh-menu-item 组件逻辑胶水（引 share core 纯函数）
 *
 * 【契约】与 plus / uniapp 的 MenuItem props 对齐：index / disabled；
 * 事件 click。share 的 getMenuItemClassNames 是真源。
 * 活跃态 / 模式由父容器 lh-menu 经 relations 下发；点击上抛
 * { index, indexPath }（indexPath 祖先链沿 parent relations 收集）。
 */
import { getMenuItemAria, getMenuItemClassNames } from '@lh-ui/share/lib/core/menu/logic'

/** menu-item 组件的属性 */
export interface LhMenuItemProps {
  /** 唯一标识 */
  index: string
  /** 禁用 */
  disabled: boolean
}

/** 默认值与 plus 的 withDefaults 一致 */
export const LH_MENU_ITEM_DEFAULTS: LhMenuItemProps = {
  index: '',
  disabled: false,
}

/** 项 class 列表（share 真源 + 端内 active 派生） */
export function getMenuItemClasses(active: boolean, disabled: boolean): string[] {
  return getMenuItemClassNames({ active, disabled })
}

/**
 * 菜单项的 aria 属性包（share getMenuItemAria 真源展平）
 *
 * role="menuitem"；禁用时输出 aria-disabled（share 契约：假值省略，
 * 端侧展平为布尔，模板原样落图）。
 */
export interface LhMenuItemAria {
  role: string
  disabled: boolean
}

export function getMenuItemAriaAttrs(disabled: boolean): LhMenuItemAria {
  const aria = getMenuItemAria({ disabled })
  return {
    role: String(aria.role ?? 'menuitem'),
    disabled: aria['aria-disabled'] === true,
  }
}

/** 父容器下发的上下文（无父容器时兜底） */
export interface LhMenuContext {
  activeKey: string
  mode: string
  collapse: boolean
  openeds: string[]
}

export const LH_MENU_ITEM_CONTEXT_DEFAULTS: LhMenuContext = {
  activeKey: '',
  mode: 'vertical',
  collapse: false,
  openeds: [],
}
