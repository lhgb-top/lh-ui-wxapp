/**
 * lh-dropdown-item 组件逻辑胶水（引 share core 纯函数）
 *
 * 【契约】与 plus / uniapp 的 DropdownItem props 对齐：command / disabled /
 * divided；事件 click。share 的 getDropdownItemClass 是真源。
 */
import {
  getDropdownItemAria,
  getDropdownItemClass,
} from '@lh-ui/share/lib/core/dropdown/logic'

/** dropdown-item 组件的属性 */
export interface LhDropdownItemProps {
  /** 指令值（点击时上抛给 dropdown 的 command 事件） */
  command: string | number | undefined
  /** 禁用 */
  disabled: boolean
  /** 显示分隔线 */
  divided: boolean
}

/** 默认值与 plus 的 withDefaults 一致 */
export const LH_DROPDOWN_ITEM_DEFAULTS: LhDropdownItemProps = {
  command: undefined,
  disabled: false,
  divided: false,
}

/** 项 class 列表（share 真源） */
export function getDropdownItemClasses(props: LhDropdownItemProps): string[] {
  return getDropdownItemClass({
    ...(props.disabled ? { disabled: true } : {}),
    ...(props.divided ? { divided: true } : {}),
  })
}

/**
 * 下拉菜单项的 aria 属性包（share getDropdownItemAria 真源展平）
 *
 * role="menuitem"；禁用时输出 aria-disabled（share 契约：假值省略，
 * 端侧展平为布尔，模板原样落图）。
 */
export interface LhDropdownItemAria {
  role: string
  disabled: boolean
}

export function getDropdownItemAriaAttrs(props: LhDropdownItemProps): LhDropdownItemAria {
  const aria = getDropdownItemAria({ disabled: props.disabled })
  return {
    role: String(aria.role ?? 'menuitem'),
    disabled: aria['aria-disabled'] === true,
  }
}
