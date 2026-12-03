/**
 * lh-radio 组件逻辑胶水（引 share core 纯函数）
 *
 * 【契约】与各端 Radio props 对齐：value / label / disabled / modelValue
 * （radio-group 模式透传当前选中值）/ type / size。
 * share 的 isRadioChecked 是选中态计算真源（Object.is 比较）。
 *
 * 【group 模式（M-w13 升级）】与 lh-radio-group 经微信原生 relations 关联：
 * 子项点击回调组 toggle，组经 _syncGroupState 下发当前值 / 组级禁用 / 尺寸；
 * 未放进 lh-radio-group 时保持「page 层透传 model-value」用法（行为完全不变）。
 */
import { isRadioChecked } from '@lh-ui/share/lib/core/radio/logic'
import { LH_TYPES_CONST } from '@lh-ui/share/lib/constants'
import type { LhComponentSize } from '@lh-ui/share/lib/core/shared/types'

export interface LhRadioProps {
  /** 该项的值 */
  value: unknown
  label: string
  disabled: boolean
  /** 当前选中值（radio-group 模式由组下发；page 层用法透传） */
  modelValue: unknown
  /** 语义类型（类名修饰，白名单见 LH_RADIO_TYPES） */
  type: string
  /** 尺寸（组模式由组统一下发，覆盖自身声明） */
  size: LhComponentSize
}

export const LH_RADIO_DEFAULTS: LhRadioProps = {
  value: undefined,
  label: '',
  disabled: false,
  modelValue: undefined,
  type: 'primary',
  size: 'medium',
}

/** 语义类型白名单（share LH_TYPES_CONST 真源） */
export const LH_RADIO_TYPES = LH_TYPES_CONST

/** 是否为当前选中项（share isRadioChecked 真源） */
export function isRadioSelected(props: LhRadioProps): boolean {
  return isRadioChecked({ modelValue: props.modelValue, value: props.value, checked: false })
}

export function getRadioClasses(props: LhRadioProps): string[] {
  const classes = ['lh-radio']
  if (props.type) classes.push(`lh-radio--${props.type}`)
  if (props.size === 'small') classes.push('lh-radio--small')
  if (props.size === 'large') classes.push('lh-radio--large')
  if (isRadioSelected(props)) classes.push('lh-radio--checked')
  if (props.disabled) classes.push('lh-radio--disabled')
  return classes
}

/**
 * radio 的 aria 属性包（share core 无 radio 专属 aria，端侧轻量纯函数）
 *
 * 语义按 APG：role="radio" + aria-checked（share isRadioChecked 真源）+
 * aria-disabled；可达名称优先取 props.label（模板内联可见文字兜底）。
 * 【登记】WXML 无法条件渲染属性：label 为空串时 aria-label 以空值落图，
 * 空值下读屏回退内联文字的表现以微信开发者工具实测为准（同 lh-checkbox 登记）。
 *
 * 调用方传「生效后的 props」（组模式须先过 effectiveDisabled /
 * currentModelValue，与 buildViewState 同源），保证组级禁用 / 组下发选中值
 * 同步反映到 aria。
 */
export interface LhRadioAria {
  role: string
  checked: boolean
  disabled: boolean
  label: string
}

export function getRadioAria(props: LhRadioProps): LhRadioAria {
  return {
    role: 'radio',
    checked: isRadioSelected(props),
    disabled: props.disabled,
    label: props.label,
  }
}
