/**
 * lh-menu 组件逻辑胶水（引 share core 纯函数）
 *
 * 【契约】与 plus / uniapp 的 Menu props 对齐：modelValue / mode / collapse /
 * defaultOpeneds / openeds / uniqueOpened。事件 update:model-value /
 * update:openeds / select / open / close。share 的 getMenuClassNames /
 * toggleMenuOpen / isMenuOpen 是真源。
 *
 * 【端内机制】uniapp 用 provide/inject 下发模式与打开列表；本端用
 * relations（child：lh-menu-item / lh-sub-menu）下发 {activeKey, mode,
 * collapse, openeds}；子项选中经 parent relations 上抛（含 indexPath 祖先链，
 * 由 menu-item / sub-menu 自身沿父链收集）。moveMenuFocus 为 DOM 入参，
 * 端上不接入（键盘导航不提供）。
 */
import {
  getMenuClassNames,
  isMenuOpen,
  toggleMenuOpen,
} from '@lh-ui/share/lib/core/menu/logic'
import type { LhMenuMode } from '@lh-ui/share/lib/core/menu/types'

/** menu 组件的属性 */
export interface LhMenuProps {
  /** 活跃项 index（受控；变化经 update:model-value 事件回传） */
  modelValue: string
  /** 展示模式（horizontal 横向 / vertical 纵向） */
  mode: LhMenuMode
  /** 折叠（纵向侧栏收起，子菜单改弹层） */
  collapse: boolean
  /** 默认打开的子菜单 index 列表 */
  defaultOpeneds: string[]
  /** 受控打开列表（传入即受控，变化经 update:openeds 回传） */
  openeds: string[]
  /** 是否只保持一个子菜单打开 */
  uniqueOpened: boolean
}

/** 默认值与 plus 的 withDefaults 一致 */
export const LH_MENU_DEFAULTS: LhMenuProps = {
  modelValue: '',
  mode: 'vertical',
  collapse: false,
  defaultOpeneds: [],
  openeds: [],
  uniqueOpened: false,
}

/** 容器 class 列表（share 真源） */
export function getMenuClasses(props: LhMenuProps): string[] {
  return getMenuClassNames({ mode: props.mode, collapse: props.collapse })
}

/** 打开列表切换（share 真源；uniqueOpened 互斥） */
export function toggleMenuOpeneds(
  openeds: string[],
  key: string,
  uniqueOpened: boolean,
): string[] {
  return toggleMenuOpen(openeds, key, uniqueOpened)
}

/** 某子菜单是否打开（受控 openeds 优先于内部状态） */
export function isSubMenuOpen(
  controlledOpeneds: string[],
  innerOpeneds: string[],
  key: string,
): boolean {
  return isMenuOpen(controlledOpeneds.length > 0 ? controlledOpeneds : innerOpeneds, key)
}
