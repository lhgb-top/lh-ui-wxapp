/**
 * lh-layout —— 页面布局容器
 *
 * virtualHost：布局家族作为 flex 容器/子项参与外部排版，宿主节点必须虚拟化。
 * 子组件（lh-aside / lh-header / lh-main / lh-footer）无独立 wxss，样式经
 * styleIsolation: 'shared' 复用本目录的净化产物（与 uniapp 同构）。
 */
import type { WxComponentOptions, WxComponentInstance } from '../../types/wx'
import { getLayoutClasses, LH_LAYOUT_DEFAULTS } from './logic'
import type { LhLayoutProps } from './logic'

export function createLhLayoutOptions(): WxComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      direction: { type: String, value: LH_LAYOUT_DEFAULTS.direction },
    },

    data: {
      classes: [] as string[],
    },

    observers: {
      direction(this: WxComponentInstance) {
        const direction = this.properties.direction as LhLayoutProps['direction']
        this.setData({ classes: getLayoutClasses({ direction }) })
      },
    },

    lifetimes: {
      attached(this: WxComponentInstance) {
        const direction = this.properties.direction as LhLayoutProps['direction']
        this.setData({ classes: getLayoutClasses({ direction }) })
      },
    },
  }
}


// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhLayoutOptions())
}
