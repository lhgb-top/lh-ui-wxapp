/**
 * lh-form-item —— 表单项
 *
 * 结构对齐 share styles/form：标签（必填星号）+ 控件（默认插槽）+
 * 错误文案。校验由容器遍历调用（validateSelf），或控件 change 时
 * 自行触发（MP 无 change 语义，控件 input/blur 自行映射）。
 */
import type { WxComponentOptions, WxComponentInstance } from '../../types/wx'
import {
  getFormItemAriaAttrs,
  getFormItemClasses,
  getFormItemErrorId,
  isItemRequired,
  LH_FORM_ITEM_DEFAULTS,
  mergeFormItemRules,
} from './logic'
import type { LhFormItemProps } from './logic'
import type { LhFormRule } from '@lh-ui/share/lib/core/form/types'
import { normalizePropsKeys } from '../../utils/props'
import {
  getFormFieldValue,
  validateFormField,
} from '@lh-ui/share/lib/core/form/logic'

/** 父容器下发的上下文 */
interface LhFormContext {
  labelPosition: string
  labelStyle: string
  model: Record<string, unknown>
}

interface LhFormItemInstance extends WxComponentInstance {
  data: Record<string, unknown> & { context: LhFormContext }
  applyFormContext(context: LhFormContext): void
  validateSelf(): Promise<string | undefined>
  resetSelf(): void
  buildViewState(): void
}

const FORM_RELATION = '../lh-form/lh-form'

export function createLhFormItemOptions(): WxComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      prop: { type: String, value: LH_FORM_ITEM_DEFAULTS.prop },
      label: { type: String, value: LH_FORM_ITEM_DEFAULTS.label },
      required: { type: null, value: LH_FORM_ITEM_DEFAULTS.required },
      rules: { type: Array, value: LH_FORM_ITEM_DEFAULTS.rules },
    },

    data: {
      classes: [] as string[],
      showStar: false,
      error: '',
      labelStyle: '',
      // 字段 aria（share getFormFieldAria 真源展平）
      errorId: '',
      ariaInvalid: false,
      ariaDescribedby: '',
      ariaRequired: false,
      context: { labelPosition: 'right', labelStyle: '', model: {} } as LhFormContext,
    },

    observers: {
      'label, required, rules': function (this: LhFormItemInstance) {
        this.buildViewState()
      },
    },

    lifetimes: {
      attached(this: LhFormItemInstance) {
        this.buildViewState()
      },
    },

    relations: {
      [FORM_RELATION]: {
        type: 'parent',
      },
    },

    methods: {
      applyFormContext(this: LhFormItemInstance, context: LhFormContext) {
        this.setData({ context, labelStyle: context.labelStyle })
        this.buildViewState()
      },
      buildViewState(this: LhFormItemInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhFormItemProps
        const context = this.data.context
        const rules = mergeFormItemRules(
          // form 侧 rules 经 properties 不暴露给 item，由容器广播时不下发规则——
          // 必填星号按 item 自身规则推导；校验时容器传 form rules（见 validateSelf
          // 读取父 properties 的兜底）
          undefined,
          props.rules,
        )
        const error = String(this.data.error ?? '')
        const required = isItemRequired(props.required, rules)
        const aria = getFormItemAriaAttrs(props.prop, error, required)
        this.setData({
          classes: getFormItemClasses(context.labelPosition, Boolean(error)),
          showStar: required,
          errorId: props.prop ? getFormItemErrorId(props.prop) : '',
          ariaInvalid: aria.invalid,
          ariaDescribedby: aria.describedby,
          ariaRequired: aria.required,
        })
      },
      /** 容器遍历调用的校验入口：合并 form rules + item rules */
      async validateSelf(this: LhFormItemInstance): Promise<string | undefined> {
        const props = normalizePropsKeys(this.properties) as unknown as LhFormItemProps
        const context = this.data.context
        const formNodes = (this.getRelationNodes(FORM_RELATION) as
          | (WxComponentInstance & { properties?: Record<string, unknown> })[]
        ) ?? []
        const formRules = (formNodes[0]?.properties?.rules as Record<string, LhFormRule[]>) ?? {}
        const rules = mergeFormItemRules(
          props.prop ? formRules[props.prop] : undefined,
          props.rules,
        )
        if (rules.length === 0) {
          if (this.data.error) {
            this.setData({ error: '' })
            this.buildViewState()
          }
          return undefined
        }
        const value = getFieldValueSafe(context.model, props.prop)
        const message = await validateFormField(value, rules, context.model)
        const next = message ?? ''
        if (next !== this.data.error) {
          this.setData({ error: next })
          this.buildViewState()
        }
        return message
      },
      resetSelf(this: LhFormItemInstance) {
        if (this.data.error) {
          this.setData({ error: '' })
          this.buildViewState()
        }
      },
      /** 供控件 change 时自行触发（可选） */
      onItemChange(this: LhFormItemInstance) {
        void this.validateSelf()
      },
    },
  }
}

/** share 字段取值（点路径） */
function getFieldValueSafe(model: Record<string, unknown>, prop: string): unknown {
  return getFormFieldValue(model, prop)
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhFormItemOptions())
}
