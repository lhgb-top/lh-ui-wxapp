/**
 * lh-input-number 组件逻辑胶水（引 share core 纯函数）
 *
 * 【契约】与 plus / uniapp 的 InputNumber props 对齐：modelValue / min /
 * max / step / stepStrictly / precision / disabled / size / controls /
 * placeholder / name。事件 update:model-value / change。share 的
 * incrementValue / decrementValue / shouldDisableIncrement /
 * shouldDisableDecrement / getDisplayValue / getInputNumberAria 是真源。
 *
 * 【端内机制】提交时机「编辑草稿 + confirm/blur 一次性提交」（uni input
 * 无原生 change；confirm 后 blur 去重防双发，同 uniapp 口径）。view 无
 * :disabled 伪类，禁用外观由 --disabled 修饰类承载。
 */
import {
  clampValue,
  decrementValue,
  getDisplayValue,
  getInputNumberAria,
  incrementValue,
  shouldDisableDecrement,
  shouldDisableIncrement,
} from '@lh-ui/share/lib/core/input-number/logic'
import type { LhComponentSize } from '@lh-ui/share/lib/core/shared/types'
import type { LhInputNumberState } from '@lh-ui/share/lib/core/input-number/types'

/** input-number 组件的属性 */
export interface LhInputNumberProps {
  /** 值（null 表示空） */
  modelValue: number | null
  /** 最小值 */
  min: number
  /** 最大值 */
  max: number
  /** 步长 */
  step: number
  /** 是否严格步进 */
  stepStrictly: boolean
  /** 数值精度 */
  precision: number | undefined
  /** 禁用 */
  disabled: boolean
  /** 尺寸 */
  size: LhComponentSize | ''
  /** 是否显示控制按钮 */
  controls: boolean
  /** 占位符 */
  placeholder: string
}

/** 默认值与 plus 的 withDefaults 一致 */
export const LH_INPUT_NUMBER_DEFAULTS: LhInputNumberProps = {
  modelValue: null,
  min: -Infinity,
  max: Infinity,
  step: 1,
  stepStrictly: false,
  precision: undefined,
  disabled: false,
  size: '',
  controls: true,
  placeholder: '',
}

/** 容器 class 列表 */
export function getInputNumberClasses(props: LhInputNumberProps): string[] {
  const classes = ['lh-input-number']
  if (props.size) classes.push(`lh-input-number--${props.size}`)
  if (props.disabled) classes.push('lh-input-number--disabled')
  if (!props.controls) classes.push('lh-input-number--no-controls')
  return classes
}

/** 步进（share 真源） */
export function stepInputNumberValue(
  value: number | null,
  direction: 'increment' | 'decrement',
  props: LhInputNumberProps,
): number | null {
  const params = [
    value,
    props.step,
    props.min,
    props.max,
    props.precision,
  ] as const
  return direction === 'increment'
    ? incrementValue(...params)
    : decrementValue(...params)
}

/** 加减按钮禁用态（share 真源） */
export function getInputNumberDisabled(props: LhInputNumberProps) {
  return {
    plus: shouldDisableIncrement(toState(props)),
    minus: shouldDisableDecrement(toState(props)),
  }
}

function toState(props: LhInputNumberProps): LhInputNumberState {
  return {
    value: props.modelValue,
    min: props.min,
    max: props.max,
    step: props.step,
    disabled: props.disabled,
    size: (props.size || 'medium') as LhComponentSize,
    controls: props.controls,
    precision: props.precision,
    placeholder: props.placeholder,
  }
}

/** 展示值（草稿优先，share getDisplayValue） */
export function getInputNumberDisplay(
  value: number | null,
  draft: string,
  placeholder: string,
): string {
  if (draft !== '') return draft
  return getDisplayValue(value, placeholder)
}

/** 把输入文本钳制为合法值（非法 → 原值不变；share clamp） */
export function parseInputNumberDraft(
  draft: string,
  current: number | null,
  props: LhInputNumberProps,
): number | null {
  const text = draft.trim()
  if (text === '') return null
  const parsed = Number(text)
  if (Number.isNaN(parsed)) return current
  return clampValue(parsed, props.min, props.max)
}

/**
 * 计数器 aria 属性包（share getInputNumberAria 真源展平，落在组件根节点）
 *
 * role="spinbutton" + aria-valuemin/max；value 非 null 时 aria-valuenow，
 * 可读文案由 aria-valuetext 承载（复用展示文本 share getDisplayValue 真源，
 * 空值回退占位符）。
 * 【登记】aria-valuemin/max 为 ±Infinity 时模板渲染为 Infinity 字符串，
 * 读屏播报表现以微信开发者工具实测为准（share 真源值原样落图）。
 */
export interface LhInputNumberAria {
  role: string
  valueNow: number | null
  valueMin: number
  valueMax: number
  disabled: boolean
  valueText: string
}

export function getInputNumberAriaAttrs(props: LhInputNumberProps): LhInputNumberAria {
  const aria = getInputNumberAria({
    value: props.modelValue ?? null,
    min: props.min,
    max: props.max,
    step: props.step,
    disabled: props.disabled,
    ariaValueText: getDisplayValue(props.modelValue ?? null, props.placeholder),
  })
  return {
    role: String(aria.role ?? 'spinbutton'),
    valueNow: typeof aria['aria-valuenow'] === 'number' ? Number(aria['aria-valuenow']) : null,
    valueMin: Number(aria['aria-valuemin']),
    valueMax: Number(aria['aria-valuemax']),
    disabled: aria['aria-disabled'] === true,
    valueText: String(aria['aria-valuetext'] ?? ''),
  }
}
