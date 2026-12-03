/**
 * lh-aside —— 布局侧栏
 *
 * virtualHost + 无独立 wxss：样式规则在 lh-layout 的净化产物里，
 * 经 styleIsolation: 'shared' 复用（与 uniapp 的子组件无独立 style.css 同构）。
 */
import type { WxComponentOptions, WxComponentInstance } from '../../types/wx'
import { getAsideClasses, getAsideStyleText, LH_ASIDE_DEFAULTS } from './logic'
import type { LhAsideProps } from './logic'
import { normalizePropsKeys } from '../../utils/props'

export function createLhAsideOptions(): WxComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      width: { type: null, value: LH_ASIDE_DEFAULTS.width },
      'extra-class': { type: String, value: '' },
    },

    data: {
      classes: [] as string[],
      asideStyle: '',
    },

    observers: {
      'width, extra-class': function (this: WxComponentInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhAsideProps
        this.setData({
          classes: getAsideClasses(props),
          asideStyle: getAsideStyleText(props),
        })
      },
    },

    lifetimes: {
      attached(this: WxComponentInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhAsideProps
        this.setData({
          classes: getAsideClasses(props),
          asideStyle: getAsideStyleText(props),
        })
      },
    },
  }
}


// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhAsideOptions())
}
