/**
 * lh-button —— 微信小程序原生 Button 组件
 *
 * 【契约】props 与 vue3 / react / uniapp 对齐（type / size / plain / block /
 * round / circle / loading / disabled + 事件 click），另开放微信原生能力：
 * open-type（getUserInfo / share / getPhoneNumber 等微信开放能力，回调用
 * bind:opentypeevent 透传 detail）。
 *
 * 模板用内置 <button> 标签（保留原生表单提交与开放能力），类名由 share 的
 * getClassNames 计算（BEM lh-button / lh-button--<mod>）。
 */
import type { WxComponentOptions, WxComponentInstance } from '../../types/wx'
import { getButtonClasses, LH_BUTTON_DEFAULTS } from './logic'
import type { LhButtonProps } from './logic'

export function createLhButtonOptions(): WxComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      type: { type: String, value: LH_BUTTON_DEFAULTS.type },
      size: { type: String, value: '' },
      plain: { type: Boolean, value: LH_BUTTON_DEFAULTS.plain },
      block: { type: Boolean, value: LH_BUTTON_DEFAULTS.block },
      round: { type: Boolean, value: LH_BUTTON_DEFAULTS.round },
      circle: { type: Boolean, value: LH_BUTTON_DEFAULTS.circle },
      loading: { type: Boolean, value: LH_BUTTON_DEFAULTS.loading },
      disabled: { type: Boolean, value: LH_BUTTON_DEFAULTS.disabled },
      // 微信原生能力：getUserInfo / share / getPhoneNumber / launchApp 等
      'open-type': { type: String, value: '' },
    },

    data: {
      classes: [] as string[],
      // 'open-type' 键的镜像：WXML 绑定 {{openType}}（模板无法按 kebab 键取 properties）
      openType: '',
    },

    observers: {
      'type, size, plain, block, round, circle, loading, disabled, open-type': function (this: WxComponentInstance) {
        this.setData({
          classes: getButtonClasses(this.properties as unknown as LhButtonProps),
          openType: this.properties['open-type'] as string,
        })
      },
    },

    lifetimes: {
      attached(this: WxComponentInstance) {
        this.setData({
          classes: getButtonClasses(this.properties as unknown as LhButtonProps),
          openType: this.properties['open-type'] as string,
        })
      },
    },

    methods: {
      onTap(this: WxComponentInstance) {
        this.triggerEvent('click', {})
      },
      // 微信开放能力回调（getuserinfo / getphonenumber / error 等）原样透传 detail
      onOpenTypeEvent(this: WxComponentInstance, event: { detail?: Record<string, unknown> }) {
        this.triggerEvent('opentypeevent', event.detail ?? {})
      },
    },
  }
}


// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhButtonOptions())
}
