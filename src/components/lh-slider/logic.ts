/**
 * lh-slider 组件逻辑胶水（引 share core 纯函数）
 *
 * 【契约】与 plus / uniapp 的 Slider props 对齐：modelValue / min / max /
 * step / disabled / range / showInput / size / marks。事件
 * update:model-value（拖动中）/ change（松手提交）。share 的
 * clampAndSnap / getValueFromPosition / getPositionFromValue /
 * getSliderClassNames / buildMarksList 是真源。
 *
 * 【端内机制】touch 事件挂 thumb wrapper（MP 沿 touchstart 目标派发
 * touchmove/touchend，无需 document 监听）；轨道位移由 plus 的同步
 * getBoundingClientRect 改为异步 SelectorQuery（拖拽会话开始预热度量，
 * 命中缓存）。showInput 为 input-number 组合，端上不提供控件（声明但
 * 忽略，docs 登记）。
 */
import {
  buildMarksList,
  clampAndSnap,
  getSliderClassNames,
  getSliderThumbAria,
  getValueFromPosition,
} from '@lh-ui/share/lib/core/slider/logic'
import type { LhComponentSize } from '@lh-ui/share/lib/core/shared/types'

/** slider 组件的属性 */
export interface LhSliderProps {
  /** 值（range 时为二元组） */
  modelValue: number | [number, number] | null
  /** 最小值 */
  min: number
  /** 最大值 */
  max: number
  /** 步长 */
  step: number
  /** 禁用 */
  disabled: boolean
  /** 双滑块 */
  range: boolean
  /** 显示输入框（端上不提供控件，声明对齐） */
  showInput: boolean
  /** 尺寸 */
  size: LhComponentSize | ''
  /** 刻度 */
  marks: Record<number, string> | undefined
}

/** 默认值与 plus 的 withDefaults 一致 */
export const LH_SLIDER_DEFAULTS: LhSliderProps = {
  modelValue: null,
  min: 0,
  max: 100,
  step: 1,
  disabled: false,
  range: false,
  showInput: false,
  size: '',
  marks: undefined,
}

/** 容器 class 列表（share 真源） */
export function getSliderClasses(props: LhSliderProps): string[] {
  return getSliderClassNames({
    value: props.modelValue ?? (props.range ? [props.min, props.min] : props.min),
    min: props.min,
    max: props.max,
    step: props.step,
    disabled: props.disabled,
    range: props.range,
    showInput: props.showInput,
    size: (props.size || 'medium') as LhComponentSize,
    marks: props.marks,
  })
}

/** 归一化为数组形态（range 与单值统一处理） */
export function normalizeSliderValue(
  props: LhSliderProps,
): number[] {
  const value = props.modelValue
  if (props.range) {
    const tuple = Array.isArray(value) ? value : [props.min, props.min]
    return [Number(tuple[0]), Number(tuple[1])]
  }
  const single = typeof value === 'number' ? value : props.min
  return [Number(single)]
}

/** 百分比位置（share 真源） */
export function getSliderPercents(props: LhSliderProps): number[] {
  const values = normalizeSliderValue(props)
  return values.map((value) =>
    props.min === props.max ? 0 : ((value - props.min) / (props.max - props.min)) * 100,
  )
}

/** 触摸位置（px，相对轨道）→ 值（share 真源） */
export function valueFromTouch(
  offsetPx: number,
  trackWidth: number,
  props: LhSliderProps,
): number {
  const pct = trackWidth > 0 ? offsetPx / trackWidth : 0
  return getValueFromPosition(pct, props.min, props.max, props.step)
}

/** 钳制 + 吸附步长（share 真源） */
export function clampSliderValue(value: number, props: LhSliderProps): number {
  return clampAndSnap(value, props.min, props.max, props.step)
}

/** 刻度列表（share 真源） */
export function getSliderMarks(props: LhSliderProps): { label: string; value: number }[] {
  return buildMarksList(props.marks)
}

/** 轨道填充区间（range 时为两值之间） */
export function getSliderFillRange(props: LhSliderProps): { left: number; width: number } {
  const percents = getSliderPercents(props)
  if (props.range) {
    const [a, b] = percents
    return { left: Math.min(a, b), width: Math.abs(b - a) }
  }
  return { left: 0, width: percents[0] }
}

/**
 * 值的可读文案（aria-valuetext 用）：range 为「a - b」，单值为字符串
 * （与 alipay 端 getSliderDisplayText 同口径，不引入文案键）
 */
export function getSliderDisplayText(props: LhSliderProps): string {
  const values = normalizeSliderValue(props)
  if (props.range) return `${values[0]} - ${values[1]}`
  return String(values[0])
}

/**
 * 滑块 aria 属性包（share getSliderThumbAria 真源展平，落在组件根节点）
 *
 * role="slider" + aria-valuenow/min/max；aria-valuetext 复用可读数值文本
 * （range 为「a - b」，优先于 valuenow 播报）。valueNow 取当前收敛值
 * （normalizeSliderValue 真源；range 取起点滑块）。
 * 【登记】range 第二滑块不单独落 aria（根节点 valuetext 已播报区间）；
 * vertical 端上不支持（share 的 aria-orientation 不输出，同平台差异登记）。
 */
export interface LhSliderAria {
  role: string
  valueNow: number
  valueMin: number
  valueMax: number
  disabled: boolean
  valueText: string
}

export function getSliderAriaAttrs(props: LhSliderProps): LhSliderAria {
  const valueNow = normalizeSliderValue(props)[0]
  const aria = getSliderThumbAria({
    value: valueNow,
    min: props.min,
    max: props.max,
    disabled: props.disabled,
    ariaValueText: getSliderDisplayText(props),
  })
  return {
    role: String(aria.role ?? 'slider'),
    valueNow: Number(aria['aria-valuenow']),
    valueMin: Number(aria['aria-valuemin']),
    valueMax: Number(aria['aria-valuemax']),
    disabled: aria['aria-disabled'] === true,
    valueText: String(aria['aria-valuetext'] ?? ''),
  }
}
