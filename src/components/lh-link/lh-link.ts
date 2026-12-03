/**
 * lh-link —— 文字链接
 *
 * 语义色 + 下划线形态走 share core 纯函数；端内无 href 导航语义，
 * 点击统一走 bind:click 交业务层。
 */
import type { WxComponentOptions, WxComponentInstance } from '../../types/wx'
import { getLinkClasses, LH_LINK_DEFAULTS } from './logic'
import type { LhLinkProps } from './logic'
import { normalizePropsKeys } from '../../utils/props'

export function createLhLinkOptions(): WxComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      type: { type: String, value: LH_LINK_DEFAULTS.type },
      underline: { type: String, value: LH_LINK_DEFAULTS.underline },
      disabled: { type: Boolean, value: LH_LINK_DEFAULTS.disabled },
    },

    data: {
      classes: [] as string[],
    },

    observers: {
      'type, underline, disabled': function (this: WxComponentInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhLinkProps
        this.setData({ classes: getLinkClasses(props) })
      },
    },

    lifetimes: {
      attached(this: WxComponentInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhLinkProps
        this.setData({ classes: getLinkClasses(props) })
      },
    },

    methods: {
      onClick(this: WxComponentInstance) {
        if (this.properties.disabled) return
        this.triggerEvent('click', {})
      },
    },
  }
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhLinkOptions())
}
