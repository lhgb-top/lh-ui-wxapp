/**
 * lh-menu-item —— 导航菜单项
 *
 * 活跃态由容器下发（index === activeKey）；点击经 parent relations 上抛
 * { index, indexPath }——indexPath 含祖先 sub-menu 的 index 链（沿父
 * relations 收集：sub-menu 暴露 menuIndex 字段）。
 *
 * 【aria】根节点落 role="menuitem" + aria-disabled
 * （share getMenuItemAria 真源，logic 层展平）。
 */
import type { WxComponentOptions, WxComponentInstance } from '../../types/wx'
import {
  getMenuItemAriaAttrs,
  getMenuItemClasses,
  LH_MENU_ITEM_CONTEXT_DEFAULTS,
  LH_MENU_ITEM_DEFAULTS,
} from './logic'
import type { LhMenuContext, LhMenuItemProps } from './logic'
import { normalizePropsKeys } from '../../utils/props'

interface LhMenuItemInstance extends WxComponentInstance {
  applyMenuContext(context: LhMenuContext): void
  buildViewState(): void
  collectAncestorPath(): string[]
}

export function createLhMenuItemOptions(): WxComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      index: { type: String, value: LH_MENU_ITEM_DEFAULTS.index },
      disabled: { type: Boolean, value: LH_MENU_ITEM_DEFAULTS.disabled },
    },

    data: {
      classes: [] as string[],
      active: false,
      context: { ...LH_MENU_ITEM_CONTEXT_DEFAULTS } as LhMenuContext,
      ariaRole: 'menuitem',
      ariaDisabled: false,
    },

    observers: {
      'index, disabled': function (this: LhMenuItemInstance) {
        this.buildViewState()
      },
    },

    lifetimes: {
      attached(this: LhMenuItemInstance) {
        this.buildViewState()
      },
    },

    relations: {
      '../lh-menu/lh-menu': {
        type: 'parent',
      },
      // 嵌套于 sub-menu 时用于收集祖先链（sub-menu 暴露 menuIndex）
      '../lh-sub-menu/lh-sub-menu': {
        type: 'parent',
      },
    },

    methods: {
      applyMenuContext(this: LhMenuItemInstance, context: LhMenuContext) {
        this.setData({ context })
        this.buildViewState()
      },
      buildViewState(this: LhMenuItemInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhMenuItemProps
        const context = this.data.context as LhMenuContext
        const active = Boolean(props.index) && props.index === context.activeKey
        const aria = getMenuItemAriaAttrs(props.disabled)
        this.setData({
          classes: getMenuItemClasses(active, props.disabled),
          active,
          ariaRole: aria.role,
          ariaDisabled: aria.disabled,
        })
      },
      /** 沿父 relations 收集祖先 sub-menu 的 index 链 */
      collectAncestorPath(this: LhMenuItemInstance): string[] {
        const parents = (this.getRelationNodes('../lh-sub-menu/lh-sub-menu') as
          | (WxComponentInstance & { menuIndex?: string })[]
        ) ?? []
        const parent = parents[0]
        if (!parent) return []
        const ancestors = (parent as unknown as { collectAncestorPath?: () => string[] })
          .collectAncestorPath
          ? (parent as unknown as { collectAncestorPath: () => string[] }).collectAncestorPath()
          : []
        return [...ancestors, parent.menuIndex ?? ''].filter(Boolean)
      },
      onItemClick(this: LhMenuItemInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhMenuItemProps
        if (props.disabled || !props.index) return
        const indexPath = this.collectAncestorPath()
        const menus = (this.getRelationNodes('../lh-menu/lh-menu') as
          | (WxComponentInstance & { onItemSelect?: (p: { index: string; indexPath: string[] }) => void })[]
        ) ?? []
        const menu = menus[0]
        this.triggerEvent('click', { index: props.index })
        if (menu && typeof menu.onItemSelect === 'function') {
          menu.onItemSelect({ index: props.index, indexPath: [...indexPath, props.index] })
        }
      },
    },
  }
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhMenuItemOptions())
}
