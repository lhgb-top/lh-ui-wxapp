/**
 * lh-spinner —— 加载旋转图
 *
 * 结构：根节点（尺寸 + 颜色内联）+ ring 子节点（view + border 三边着色，
 * 见 logic.ts 端内实现登记）。作为 flex/grid 子项参与外部布局时宿主节点
 * 无需虚拟化（根节点本身即尺寸容器）。
 */
import type { WxComponentOptions, WxComponentInstance } from '../../types/wx'
import {
  getSpinnerClasses,
  getSpinnerRingBorderWidth,
  getSpinnerRootStyle,
  LH_SPINNER_DEFAULTS,
} from './logic'
import type { LhSpinnerProps } from './logic'
import { normalizePropsKeys } from '../../utils/props'

export function createLhSpinnerOptions(): WxComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      size: { type: String, value: LH_SPINNER_DEFAULTS.size },
      color: { type: String, value: LH_SPINNER_DEFAULTS.color },
    },

    data: {
      classes: [] as string[],
      rootStyle: '',
      ringBorderWidth: 3,
    },

    observers: {
      'size, color': function (this: WxComponentInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhSpinnerProps
        this.setData({
          classes: getSpinnerClasses(props),
          rootStyle: getSpinnerRootStyle(props),
          ringBorderWidth: getSpinnerRingBorderWidth(props),
        })
      },
    },

    lifetimes: {
      attached(this: WxComponentInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhSpinnerProps
        this.setData({
          classes: getSpinnerClasses(props),
          rootStyle: getSpinnerRootStyle(props),
          ringBorderWidth: getSpinnerRingBorderWidth(props),
        })
      },
    },
  }
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhSpinnerOptions())
}
