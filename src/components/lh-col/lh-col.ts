/**
 * lh-col —— 栅格列
 *
 * virtualHost + 无独立 wxss：本组件的 .lh-col 规则在 lh-row 的净化产物里
 * （share styles/grid 一份源），经 styleIsolation: 'shared' 跨组件生效——
 * 与 uniapp 的 lh-col 无独立 style.css 同构。栅格定位走内联 grid-column
 * （share core getColStyle 真源）。
 */
import type { WxComponentOptions, WxComponentInstance } from '../../types/wx'
import { getColClasses, getColStyleText, LH_COL_DEFAULTS } from './logic'
import type { LhColProps } from './logic'
import { normalizePropsKeys } from '../../utils/props'

export function createLhColOptions(): WxComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      span: { type: Number, value: LH_COL_DEFAULTS.span },
      offset: { type: Number, value: LH_COL_DEFAULTS.offset },
      push: { type: Number, value: LH_COL_DEFAULTS.push },
      pull: { type: Number, value: LH_COL_DEFAULTS.pull },
    },

    data: {
      classes: [] as string[],
      colStyle: '',
    },

    observers: {
      'span, offset, push, pull': function (this: WxComponentInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhColProps
        this.setData({
          classes: getColClasses(props),
          colStyle: getColStyleText(props),
        })
      },
    },

    lifetimes: {
      attached(this: WxComponentInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhColProps
        this.setData({
          classes: getColClasses(props),
          colStyle: getColStyleText(props),
        })
      },
    },
  }
}


// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhColOptions())
}
