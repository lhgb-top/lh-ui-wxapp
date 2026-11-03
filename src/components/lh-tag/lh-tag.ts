/**
 * lh-tag —— 微信小程序原生 Tag 组件
 *
 * 【契约】props 与各端对齐：type / size / closable / disabled / round / hit。
 */
import type { WxComponentOptions, WxComponentInstance } from '../../types/wx'
import { getTagClasses, LH_TAG_DEFAULTS } from './logic'
import type { LhTagProps } from './logic'

export function createLhTagOptions(): WxComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      type: { type: String, value: LH_TAG_DEFAULTS.type },
      size: { type: String, value: '' },
      closable: { type: Boolean, value: LH_TAG_DEFAULTS.closable },
      disabled: { type: Boolean, value: LH_TAG_DEFAULTS.disabled },
      round: { type: Boolean, value: LH_TAG_DEFAULTS.round },
      hit: { type: Boolean, value: LH_TAG_DEFAULTS.hit },
    },

    data: {
      classes: [] as string[],
    },

    observers: {
      'type, size, closable, disabled, round, hit': function (this: WxComponentInstance) {
        this.setData({ classes: getTagClasses(this.properties as unknown as LhTagProps) })
      },
    },

    lifetimes: {
      attached(this: WxComponentInstance) {
        this.setData({ classes: getTagClasses(this.properties as unknown as LhTagProps) })
      },
    },

    methods: {
      onClose(this: WxComponentInstance) {
        if (this.properties.disabled) return
        this.triggerEvent('close', {})
      },
    },
  }
}


// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhTagOptions())
}
