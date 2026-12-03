/**
 * lh-header —— 布局顶栏
 *
 * virtualHost + 无独立 wxss：样式规则在 lh-layout 的净化产物里，
 * 经 styleIsolation: 'shared' 复用（与 uniapp 的子组件无独立 style.css 同构）。
 */
import type { WxComponentOptions, WxComponentInstance } from '../../types/wx'
import { getHeaderClasses } from './logic'
import { normalizePropsKeys } from '../../utils/props'

export function createLhHeaderOptions(): WxComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      'extra-class': { type: String, value: '' },
    },

    data: {
      classes: [] as string[],
    },

    observers: {
      'extra-class': function (this: WxComponentInstance) {
        const props = normalizePropsKeys(this.properties) as { extraClass?: string }
        this.setData({ classes: getHeaderClasses(props) })
      },
    },

    lifetimes: {
      attached(this: WxComponentInstance) {
        const props = normalizePropsKeys(this.properties) as { extraClass?: string }
        this.setData({ classes: getHeaderClasses(props) })
      },
    },
  }
}


// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhHeaderOptions())
}
