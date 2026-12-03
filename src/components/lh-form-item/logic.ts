/**
 * lh-form-item 组件逻辑胶水（引 share core 纯函数）
 *
 * 【契约】与 plus / uniapp 的 FormItem props 对齐：prop / label /
 * required / rules。share 的 validateFormField 是校验真源。
 * 上下文（label 位置 / 宽度 / model）由父容器 lh-form 经 relations 下发。
 */
import {
  getFormFieldAria,
  getFormFieldErrorId,
  validateFormField,
} from '@lh-ui/share/lib/core/form/logic'
import type { LhFormRule } from '@lh-ui/share/lib/core/form/types'

/** form-item 组件的属性 */
export interface LhFormItemProps {
  /** 字段名（model 的键，支持点路径） */
  prop: string
  /** 标签 */
  label: string
  /** 是否必填（不传则按 rules 推导） */
  required: boolean | undefined
  /** 附加规则（与 form rules[prop] 合并） */
  rules: LhFormRule[] | undefined
}

/** 默认值与 plus 的 withDefaults 一致 */
export const LH_FORM_ITEM_DEFAULTS: LhFormItemProps = {
  prop: '',
  label: '',
  required: undefined,
  rules: undefined,
}

/** 容器 class 列表（标签位置 + 错误态修饰） */
export function getFormItemClasses(labelPosition: string, hasError: boolean): string[] {
  const classes = ['lh-form-item', `lh-form-item--label-${labelPosition}`]
  if (hasError) classes.push('lh-form-item--error')
  return classes
}

/** 合并 form 规则与 item 规则（item 规则优先在后） */
export function mergeFormItemRules(
  formRules: LhFormRule[] | undefined,
  itemRules: LhFormRule[] | undefined,
): LhFormRule[] {
  return [...(formRules ?? []), ...(itemRules ?? [])]
}

/** 是否必填（显式 required > 任一规则 required） */
export function isItemRequired(
  required: boolean | undefined,
  rules: LhFormRule[],
): boolean {
  if (typeof required === 'boolean') return required
  return rules.some((rule) => rule.required)
}

/** share 校验真源包装 */
export function validateItemField(
  value: unknown,
  rules: LhFormRule[],
  model: Record<string, unknown>,
  requiredMessage?: string,
): string | undefined | Promise<string | undefined> {
  return validateFormField(value, rules, model, requiredMessage)
}

/** 错误文案元素 id（share getFormFieldErrorId 真源） */
export function getFormItemErrorId(prop: string): string {
  return getFormFieldErrorId(prop)
}

/**
 * 字段的 aria 属性包（share getFormFieldAria 真源展平）
 *
 * 校验失败时输出 aria-invalid + aria-describedby（指向错误文案元素
 * id，由模板渲染并绑定）；必填时输出 aria-required。控件经默认插槽
 * 注入，MP 无法跨组件 v-bind，属性落图在内容包裹视图上（端内口径）。
 */
export interface LhFormItemAria {
  invalid: boolean
  describedby: string
  required: boolean
}

export function getFormItemAriaAttrs(
  prop: string,
  error: string,
  required: boolean,
): LhFormItemAria {
  const aria = getFormFieldAria({ prop, error: error || undefined, required })
  return {
    invalid: aria['aria-invalid'] === true,
    describedby: typeof aria['aria-describedby'] === 'string' ? String(aria['aria-describedby']) : '',
    required: aria['aria-required'] === true,
  }
}
