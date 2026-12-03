/**
 * lh-input-number —— 计数器
 *
 * 结构对齐 share styles/input-number：减号按钮 + 输入框 + 加号按钮
 * （controls=false 时隐藏）。输入为草稿态，confirm/blur 一次性提交。
 *
 * 【aria】根节点落 role="spinbutton" + aria-valuemin/max/now + aria-valuetext
 * （share getInputNumberAria 真源，logic 层展平，见 logic.ts 登记）。
 */
import type { WxComponentOptions, WxComponentInstance } from '../../types/wx'
import {
  getInputNumberAriaAttrs,
  getInputNumberClasses,
  getInputNumberDisabled,
  getInputNumberDisplay,
  LH_INPUT_NUMBER_DEFAULTS,
  parseInputNumberDraft,
  stepInputNumberValue,
} from './logic'
import type { LhInputNumberProps } from './logic'
import { normalizePropsKeys } from '../../utils/props'

interface LhInputNumberInstance extends WxComponentInstance {
  draft: string
  buildViewState(): void
  submit(): void
}

export function createLhInputNumberOptions(): WxComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      'model-value': { type: null, value: LH_INPUT_NUMBER_DEFAULTS.modelValue },
      min: { type: Number, value: LH_INPUT_NUMBER_DEFAULTS.min },
      max: { type: Number, value: LH_INPUT_NUMBER_DEFAULTS.max },
      step: { type: Number, value: LH_INPUT_NUMBER_DEFAULTS.step },
      'step-strictly': { type: Boolean, value: LH_INPUT_NUMBER_DEFAULTS.stepStrictly },
      precision: { type: Number, value: LH_INPUT_NUMBER_DEFAULTS.precision },
      disabled: { type: Boolean, value: LH_INPUT_NUMBER_DEFAULTS.disabled },
      size: { type: String, value: LH_INPUT_NUMBER_DEFAULTS.size },
      controls: { type: Boolean, value: LH_INPUT_NUMBER_DEFAULTS.controls },
      placeholder: { type: String, value: LH_INPUT_NUMBER_DEFAULTS.placeholder },
    },

    data: {
      classes: [] as string[],
      display: '',
      plusDisabled: false,
      minusDisabled: false,
      ariaRole: 'spinbutton',
      ariaValueNow: null as number | null,
      ariaValueMin: -Infinity,
      ariaValueMax: Infinity,
      ariaDisabled: false,
      ariaValueText: '',
    },

    observers: {
      'model-value, min, max, step, disabled, size, controls, precision':
        function (this: LhInputNumberInstance) {
          this.draft = ''
          this.buildViewState()
        },
    },

    lifetimes: {
      attached(this: LhInputNumberInstance) {
        this.draft = ''
        this.buildViewState()
      },
    },

    methods: {
      buildViewState(this: LhInputNumberInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhInputNumberProps
        const disabled = getInputNumberDisabled(props)
        const aria = getInputNumberAriaAttrs(props)
        this.setData({
          classes: getInputNumberClasses(props),
          display: getInputNumberDisplay(
            props.modelValue ?? null,
            this.draft,
            props.placeholder,
          ),
          plusDisabled: disabled.plus,
          minusDisabled: disabled.minus,
          ariaRole: aria.role,
          ariaValueNow: aria.valueNow,
          ariaValueMin: aria.valueMin,
          ariaValueMax: aria.valueMax,
          ariaDisabled: aria.disabled,
          ariaValueText: aria.valueText,
        })
      },
      onPlus(this: LhInputNumberInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhInputNumberProps
        if (props.disabled || getInputNumberDisabled(props).plus) return
        const next = stepInputNumberValue(props.modelValue ?? null, 'increment', props)
        this.draft = ''
        this.triggerEvent('update:model-value', { value: next })
        this.triggerEvent('change', { value: next })
        this.buildViewState()
      },
      onMinus(this: LhInputNumberInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhInputNumberProps
        if (props.disabled || getInputNumberDisabled(props).minus) return
        const next = stepInputNumberValue(props.modelValue ?? null, 'decrement', props)
        this.draft = ''
        this.triggerEvent('update:model-value', { value: next })
        this.triggerEvent('change', { value: next })
        this.buildViewState()
      },
      onInput(this: LhInputNumberInstance, event: { detail?: { value?: string } }) {
        this.draft = event.detail?.value ?? ''
        this.buildViewState()
      },
      /** confirm / blur 统一提交（confirm 后 blur 去重防双发） */
      onConfirm(this: LhInputNumberInstance) {
        this.submit()
      },
      onBlur(this: LhInputNumberInstance, event: { detail?: { value?: string } }) {
        if (this.draft === '' && event.detail?.value === this.data.display) return
        if (this.draft === (event.detail?.value ?? '') || this.draft === '') {
          if (this.draft === '') return
        }
        this.submit()
      },
      submit(this: LhInputNumberInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhInputNumberProps
        if (this.draft === '') return
        const next = parseInputNumberDraft(this.draft, props.modelValue ?? null, props)
        this.draft = ''
        if (next === props.modelValue) {
          this.buildViewState()
          return
        }
        this.triggerEvent('update:model-value', { value: next })
        this.triggerEvent('change', { value: next })
        this.buildViewState()
      },
    },
  }
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhInputNumberOptions())
}
