/**
 * lh-menu-item-group —— 微信小程序原生 Menu 分组组件
 *
 * 【契约】与 plus / uniapp 同构：title（标题，也可用 title 插槽）+ 组内
 * lh-menu-item 插槽。纯展示型，无状态；virtualHost 不需要（分组壳承担
 * .lh-menu-item-group 样式，须真实节点）。
 */
import type { WxComponentOptions, WxComponentInstance } from '../../types/wx'
import { getMenuItemGroupClasses, LH_MENU_ITEM_GROUP_DEFAULTS } from './logic'
import type { LhMenuItemGroupProps } from './logic'

/** 组件实例（追加本组件自定义方法） */
interface LhMenuItemGroupInstance extends WxComponentInstance {
  buildViewState(props: LhMenuItemGroupProps): Record<string, unknown>
}

export function createLhMenuItemGroupOptions(): WxComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      title: { type: String, value: LH_MENU_ITEM_GROUP_DEFAULTS.title },
    },

    data: {
      classes: [] as string[],
    },

    observers: {
      title: function (this: LhMenuItemGroupInstance) {
        this.setData({ classes: getMenuItemGroupClasses() })
      },
    },

    lifetimes: {
      attached(this: LhMenuItemGroupInstance) {
        this.setData({ classes: getMenuItemGroupClasses() })
      },
    },

    methods: {
      buildViewState(this: LhMenuItemGroupInstance) {
        return { classes: getMenuItemGroupClasses() }
      },
    },
  }
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhMenuItemGroupOptions())
}
