/**
 * lh-config-provider —— 主题/配置包装组件
 *
 * 小程序无 provide/inject，config 单例（src/config-provider/config.ts）承载
 * 全局配置；本组件作为**可选**的视图层包装：套在页面根节点外，
 * 按 mode 属性切换 .dark 类（暗色令牌沿 WXSS 级联生效）。
 *
 * JS 配置（size / zIndex / locale / theme）直接调单例：
 *   import { setLhConfig } from '@lh-ui/wxapp'
 *   setLhConfig({ size: 'large' })
 */
import type { WxComponentOptions, WxComponentInstance } from '../../types/wx'
import { getLhConfigProviderClasses, LH_CONFIG_PROVIDER_DEFAULTS } from './logic'
import type { LhConfigProviderProps } from './logic'
import { setLhConfig } from '../../config-provider/config'

export function createLhConfigProviderOptions(): WxComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      /** 主题模式：light / dark（切换 .dark 类，暗色令牌走 page.dark/.dark 级联） */
      mode: { type: String, value: LH_CONFIG_PROVIDER_DEFAULTS.mode },
      /** 语言（BCP-47；空串不注入，非空写入 config 单例并联动 share lhlocale） */
      locale: { type: String, value: LH_CONFIG_PROVIDER_DEFAULTS.locale },
    },

    data: {
      classes: [] as string[],
    },

    observers: {
      'mode, locale': function (
        this: WxComponentInstance,
        mode: string,
        locale: string,
      ) {
        this.setData({
          classes: getLhConfigProviderClasses(mode),
        })
        if (typeof locale === 'string' && locale) {
          setLhConfig({ locale: locale as never })
        }
      },
    },

    lifetimes: {
      attached(this: WxComponentInstance) {
        const mode = this.properties.mode as LhConfigProviderProps['mode']
        const locale = this.properties.locale as string
        this.setData({
          classes: getLhConfigProviderClasses(mode),
        })
        if (locale) {
          setLhConfig({ locale: locale as never })
        }
      },
    },
  }
}


// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhConfigProviderOptions())
}
