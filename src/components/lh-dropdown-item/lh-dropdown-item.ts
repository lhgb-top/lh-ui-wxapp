/**
 * lh-dropdown-item —— 下拉菜单项
 *
 * 类名（--disabled / --divided）由 share 真源产出；点击经 parent relations
 * 上抛 command 给 lh-dropdown（hideOnClick 时自动关闭）。
 *
 * 【aria】根节点落 role="menuitem" + aria-disabled
 * （share getDropdownItemAria 真源，logic 层展平）。
 */
import type { WxComponentOptions, WxComponentInstance } from '../../types/wx'
import {
  getDropdownItemAriaAttrs,
  getDropdownItemClasses,
  LH_DROPDOWN_ITEM_DEFAULTS,
} from './logic'
import type { LhDropdownItemProps } from './logic'
import { normalizePropsKeys } from '../../utils/props'

export function createLhDropdownItemOptions(): WxComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      command: { type: null, value: LH_DROPDOWN_ITEM_DEFAULTS.command },
      disabled: { type: Boolean, value: LH_DROPDOWN_ITEM_DEFAULTS.disabled },
      divided: { type: Boolean, value: LH_DROPDOWN_ITEM_DEFAULTS.divided },
    },

    data: {
      classes: [] as string[],
      ariaRole: 'menuitem',
      ariaDisabled: false,
    },

    observers: {
      'command, disabled, divided': function (this: WxComponentInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhDropdownItemProps
        const aria = getDropdownItemAriaAttrs(props)
        this.setData({ classes: getDropdownItemClasses(props), ariaRole: aria.role, ariaDisabled: aria.disabled })
      },
    },

    lifetimes: {
      attached(this: WxComponentInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhDropdownItemProps
        const aria = getDropdownItemAriaAttrs(props)
        this.setData({ classes: getDropdownItemClasses(props), ariaRole: aria.role, ariaDisabled: aria.disabled })
      },
    },

    relations: {
      '../lh-dropdown/lh-dropdown': {
        type: 'parent',
      },
    },

    methods: {
      onItemClick(this: WxComponentInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhDropdownItemProps
        if (props.disabled) return
        this.triggerEvent('click', { command: props.command })
        const dropdpmNodes = (this.getRelationNodes('../lh-dropdown/lh-dropdown') as
          | (WxComponentInstance & { onItemCommand?: (c: unknown) => void })[]
        ) ?? []
        const dropdown = dropdpmNodes[0]
        if (dropdown && typeof dropdown.onItemCommand === 'function') {
          dropdown.onItemCommand(props.command)
        }
      },
    },
  }
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhDropdownItemOptions())
}
