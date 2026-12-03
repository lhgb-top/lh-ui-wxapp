/**
 * lh-statistic —— 统计数值
 *
 * 结构对齐 share styles/statistic：title / content(prefix + value + suffix)。
 */
import type { WxComponentOptions, WxComponentInstance } from '../../types/wx'
import { LH_STATISTIC_DEFAULTS, getStatisticClasses, getStatisticDisplayValue } from './logic'
import type { LhStatisticProps } from './logic'
import { normalizePropsKeys } from '../../utils/props'

export function createLhStatisticOptions(): WxComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      title: { type: String, value: LH_STATISTIC_DEFAULTS.title },
      value: { type: null, value: LH_STATISTIC_DEFAULTS.value },
      precision: { type: Number, value: LH_STATISTIC_DEFAULTS.precision },
      separator: { type: String, value: LH_STATISTIC_DEFAULTS.separator },
      prefix: { type: String, value: LH_STATISTIC_DEFAULTS.prefix },
      suffix: { type: String, value: LH_STATISTIC_DEFAULTS.suffix },
    },

    data: {
      classes: [] as string[],
      displayValue: '',
    },

    observers: {
      'value, precision, separator': function (this: WxComponentInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhStatisticProps
        this.setData({
          classes: getStatisticClasses(props),
          displayValue: getStatisticDisplayValue(props),
        })
      },
    },

    lifetimes: {
      attached(this: WxComponentInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhStatisticProps
        this.setData({
          classes: getStatisticClasses(props),
          displayValue: getStatisticDisplayValue(props),
        })
      },
    },
  }
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhStatisticOptions())
}
