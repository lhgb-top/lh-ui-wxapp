/**
 * lh-descriptions —— 描述列表
 *
 * 结构对齐 share styles/descriptions：标题（__header）+ 主体（__body，
 * __row 行 = __label + __content，行末 __filler 补位）。行布局走内联 flex
 * 百分比（见 logic.ts 端内差异登记）。
 */
import type { WxComponentOptions, WxComponentInstance } from '../../types/wx'
import {
  buildDescriptionViewRows,
  getDescriptionsClasses,
  getDescriptionsLabelBasis,
  LH_DESCRIPTIONS_DEFAULTS,
} from './logic'
import type { LhDescriptionsProps } from './logic'
import { normalizePropsKeys } from '../../utils/props'

export function createLhDescriptionsOptions(): WxComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      title: { type: String, value: LH_DESCRIPTIONS_DEFAULTS.title },
      column: { type: Number, value: LH_DESCRIPTIONS_DEFAULTS.column },
      border: { type: Boolean, value: LH_DESCRIPTIONS_DEFAULTS.border },
      items: { type: Array, value: LH_DESCRIPTIONS_DEFAULTS.items },
    },

    data: {
      classes: [] as string[],
      rows: [] as unknown[],
      labelBasis: '',
    },

    observers: {
      'title, column, border, items': function (this: WxComponentInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhDescriptionsProps
        this.setData({
          classes: getDescriptionsClasses(props),
          rows: buildDescriptionViewRows(props),
          labelBasis: getDescriptionsLabelBasis(props),
        })
      },
    },

    lifetimes: {
      attached(this: WxComponentInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhDescriptionsProps
        this.setData({
          classes: getDescriptionsClasses(props),
          rows: buildDescriptionViewRows(props),
          labelBasis: getDescriptionsLabelBasis(props),
        })
      },
    },
  }
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhDescriptionsOptions())
}
