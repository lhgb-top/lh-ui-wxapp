/**
 * lh-form 组件逻辑胶水（引 share core 纯函数）
 *
 * 【契约】与 plus / uniapp 的 Form props 对齐：model / rules /
 * labelPosition / labelWidth / inline。暴露 validate / validateField /
 * resetFields 供页面经 selectComponent 调用（onReady 之后、按钮 tap 时）。
 * share 的 getFormFieldValue / validateFormField 是字段取值与校验真源。
 *
 * 【端内机制】uniapp 用 provide/inject 注册字段；本端用 relations
 * （type: 'child'）收集 lh-form-item，label 位置/宽度等上下文经 relations
 * 下发，校验时遍历子项调 item 的 validateSelf / resetSelf。MP 无 change
 * 语义，控件 input/blur 自行映射（同 uniapp 口径）；表单提交走
 * validate(): Promise<boolean> 手动提交。
 */
import { getFormFieldValue } from '@lh-ui/share/lib/core/form/logic'

/** form 组件的属性 */
export interface LhFormProps {
  /** 数据模型 */
  model: Record<string, unknown>
  /** 校验规则（按 prop 分组） */
  rules: Record<string, unknown[]> | undefined
  /** 标签位置 */
  labelPosition: 'left' | 'right' | 'top' | 'bottom'
  /** 标签宽度 */
  labelWidth: string | number | undefined
  /** 行内表单 */
  inline: boolean
}

/** 默认值与 plus 的 withDefaults 一致 */
export const LH_FORM_DEFAULTS: LhFormProps = {
  model: {},
  rules: undefined,
  labelPosition: 'right',
  labelWidth: undefined,
  inline: false,
}

/** 容器 class 列表 */
export function getFormClasses(props: LhFormProps): string[] {
  const classes = ['lh-form']
  if (props.inline) classes.push('lh-form--inline')
  classes.push(`lh-form--label-${props.labelPosition}`)
  return classes
}

/** 标签宽度内联 style（数字转 px） */
export function getFormLabelStyleText(labelWidth: string | number | undefined): string {
  if (labelWidth === undefined || labelWidth === null || labelWidth === '') return ''
  const px = typeof labelWidth === 'number' ? `${labelWidth}px` : labelWidth
  return `width: ${px};`
}

/** share 字段取值真源包装 */
export function getFormFieldValueSafe(
  model: Record<string, unknown>,
  prop: string,
): unknown {
  return getFormFieldValue(model, prop)
}
