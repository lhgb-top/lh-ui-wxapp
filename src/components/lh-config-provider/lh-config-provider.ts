/**
 * lh-config-provider —— 主题/配置包装组件
 *
 * 小程序无 provide/inject，config 单例（src/config-provider/config.ts）承载
 * 全局配置；本组件作为**可选**的视图层包装：套在页面根节点外，
 * 按 theme 属性切换 .dark 类（暗色令牌沿 WXSS 级联生效）。
 *
 * JS 配置（size / zIndex / locale / theme）直接调单例：
 *   import { setLhConfig } from '@lh-ui/wxapp'
 *   setLhConfig({ size: 'large' })
 */
import type { WxComponentOptions, WxComponentInstance } from '../../types/wx'

export function createLhConfigProviderOptions(): WxComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      /** 主题模式：light / dark（切换 .dark 类，暗色令牌走 page.dark/.dark 级联） */
      mode: { type: String, value: 'light' },
    },

    data: {
      classes: [] as string[],
    },

    observers: {
      mode(this: WxComponentInstance) {
        const mode = this.properties.mode as string
        this.setData({
          classes: ['lh-config-provider', mode === 'dark' ? 'dark' : ''].filter(Boolean),
        })
      },
    },

    lifetimes: {
      attached(this: WxComponentInstance) {
        const mode = this.properties.mode as string
        this.setData({
          classes: ['lh-config-provider', mode === 'dark' ? 'dark' : ''].filter(Boolean),
        })
      },
    },
  }
}


// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhConfigProviderOptions())
}
