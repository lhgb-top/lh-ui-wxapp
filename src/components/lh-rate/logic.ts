/**
 * lh-rate 组件逻辑胶水（引 share core 纯函数）
 *
 * 【契约】与 plus / uniapp 的 Rate props 对齐：modelValue / max /
 * allowHalf / readonly / disabled / character / showScore / scoreTemplate。
 * 事件 update:model-value / change。share 的 clampRate / stepRate /
 * getStarFill / getRateClassNames / getRateAriaText 是真源。
 *
 * 【端内降级】半星命中依赖 offsetX，MP 无该字段，点击退化整星
 * （同 uniapp 注册；可用 touch + 异步 SelectorQuery 自行扩展，不内置）。
 */
import {
  clampRate,
  getRateAria,
  getRateClassNames,
  getStarFill,
} from '@lh-ui/share/lib/core/rate/logic'

/** rate 组件的属性 */
export interface LhRateProps {
  /** 当前分值 */
  modelValue: number
  /** 最大分值（星数） */
  max: number
  /** 允许半星（端上点击退化整星） */
  allowHalf: boolean
  /** 只读 */
  readonly: boolean
  /** 禁用 */
  disabled: boolean
  /** 字符（默认 ★） */
  character: string
  /** 显示当前分值 */
  showScore: boolean
  /** 分值文案模板（{value} 占位） */
  scoreTemplate: string
}

/** 默认值与 plus 的 withDefaults 一致 */
export const LH_RATE_DEFAULTS: LhRateProps = {
  modelValue: 0,
  max: 5,
  allowHalf: false,
  readonly: false,
  disabled: false,
  character: '★',
  showScore: false,
  scoreTemplate: '{value}',
}

/** 容器 class 列表（share 真源） */
export function getRateClasses(props: LhRateProps): string[] {
  return getRateClassNames({
    max: props.max,
    value: props.modelValue,
    allowHalf: props.allowHalf,
    readonly: props.readonly,
    disabled: props.disabled,
  })
}

/** 每颗星的填充形态序列（share getStarFill 真源，星序 1 基，与 uniapp 同口径） */
export function getStarFills(props: LhRateProps): ('full' | 'half' | 'empty')[] {
  const fills: ('full' | 'half' | 'empty')[] = []
  for (let i = 0; i < props.max; i += 1) {
    fills.push(getStarFill(props.modelValue, i + 1, props.allowHalf))
  }
  return fills
}

/** 点击第 index 颗星的取值（端内整星退化） */
export function getRateValueFromTap(index: number, props: LhRateProps): number {
  return clampRate(index + 1, props.max)
}

/** 分值文案（模板占位替换） */
export function getRateScoreText(props: LhRateProps): string {
  return props.scoreTemplate.replace('{value}', String(props.modelValue))
}

/**
 * 评分 aria 属性包（share getRateAria 真源展平，落在组件根节点）
 *
 * 评分是滑块语义（APG rating 常用 slider 实现）：role="slider" +
 * aria-valuenow/min/max；可读文案由 aria-valuetext 承载（复用分值文案）。
 * 【登记】readonly 非 disabled 语义，share 包未承载不输出（同 alipay 端登记）。
 */
export interface LhRateAria {
  role: string
  valueNow: number
  valueMin: number
  valueMax: number
  disabled: boolean
  valueText: string
}

export function getRateAriaAttrs(props: LhRateProps): LhRateAria {
  const aria = getRateAria({
    value: clampRate(props.modelValue, props.max),
    max: props.max,
    disabled: props.disabled,
    ariaValueText: getRateScoreText(props),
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
