/**
 * lh-rate —— 评分
 *
 * 结构对齐 share styles/rate：星星序列（character 文本）+ 可选分值文案。
 * 点击整星取值（半星端内退化，见 logic.ts 登记）。
 *
 * 【aria】根节点落 role="slider" + aria-valuenow/min/max + aria-valuetext
 * （share getRateAria 真源，logic 层展平，见 logic.ts 登记）。
 */
import type { WxComponentOptions, WxComponentInstance } from '../../types/wx'
import {
  getRateAriaAttrs,
  getRateClasses,
  getRateScoreText,
  getStarFills,
  getRateValueFromTap,
  LH_RATE_DEFAULTS,
} from './logic'
import type { LhRateProps } from './logic'
import { normalizePropsKeys } from '../../utils/props'

interface LhRateInstance extends WxComponentInstance {
  buildViewState(): void
}

export function createLhRateOptions(): WxComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      'model-value': { type: Number, value: LH_RATE_DEFAULTS.modelValue },
      max: { type: Number, value: LH_RATE_DEFAULTS.max },
      'allow-half': { type: Boolean, value: LH_RATE_DEFAULTS.allowHalf },
      readonly: { type: Boolean, value: LH_RATE_DEFAULTS.readonly },
      disabled: { type: Boolean, value: LH_RATE_DEFAULTS.disabled },
      character: { type: String, value: LH_RATE_DEFAULTS.character },
      'show-score': { type: Boolean, value: LH_RATE_DEFAULTS.showScore },
      'score-template': { type: String, value: LH_RATE_DEFAULTS.scoreTemplate },
    },

    data: {
      classes: [] as string[],
      fills: [] as string[],
      stars: [] as number[],
      scoreText: '',
      ariaRole: 'slider',
      ariaValueNow: 0,
      ariaValueMin: 0,
      ariaValueMax: 5,
      ariaDisabled: false,
      ariaValueText: '',
    },

    observers: {
      'model-value, max, allow-half, readonly, disabled, show-score, score-template':
        function (this: LhRateInstance) {
          this.buildViewState()
        },
    },

    lifetimes: {
      attached(this: LhRateInstance) {
        this.buildViewState()
      },
    },

    methods: {
      buildViewState(this: LhRateInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhRateProps
        const aria = getRateAriaAttrs(props)
        this.setData({
          classes: getRateClasses(props),
          fills: getStarFills(props),
          stars: Array.from({ length: props.max }, (_, i) => i),
          scoreText: props.showScore ? getRateScoreText(props) : '',
          ariaRole: aria.role,
          ariaValueNow: aria.valueNow,
          ariaValueMin: aria.valueMin,
          ariaValueMax: aria.valueMax,
          ariaDisabled: aria.disabled,
          ariaValueText: aria.valueText,
        })
      },
      onStarTap(this: LhRateInstance, event: { currentTarget?: { dataset?: { index?: number } } }) {
        const props = normalizePropsKeys(this.properties) as unknown as LhRateProps
        if (props.disabled || props.readonly) return
        const index = event.currentTarget?.dataset?.index
        if (typeof index !== 'number') return
        const next = getRateValueFromTap(index, props)
        if (next === props.modelValue) return
        this.triggerEvent('update:model-value', { value: next })
        this.triggerEvent('change', { value: next })
      },
    },
  }
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhRateOptions())
}
