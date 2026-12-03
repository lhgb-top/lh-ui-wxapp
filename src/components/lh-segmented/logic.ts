/**
 * lh-segmented 组件逻辑胶水（引 share core 纯函数）
 *
 * 【契约】与 plus / uniapp 的 Segmented props 对齐：modelValue / options /
 * disabled / block。事件 update:model-value / change。share 的
 * normalizeSegmentedOptions / getSegmentedClassNames 是真源。
 * 选中滑块走纯 CSS 过渡，不依赖 transitionend（同 uniapp 口径）。
 */
import {
  getSegmentedClassNames,
  getSegmentedItemAria,
  getSegmentedAria,
  isSegmentedDisabled,
  normalizeSegmentedOptions,
} from '@lh-ui/share/lib/core/segmented/logic'
import type {
  LhSegmentedInput,
  LhSegmentedNormalized,
} from '@lh-ui/share/lib/core/segmented/types'

/** segmented 组件的属性 */
export interface LhSegmentedProps {
  /** 当前值 */
  modelValue: LhSegmentedNormalized['value'] | undefined
  /** 选项（字符串快捷写法或对象） */
  options: LhSegmentedInput[]
  /** 整体禁用 */
  disabled: boolean
  /** 块级宽度 */
  block: boolean
}

/** 默认值与 plus 的 withDefaults 一致 */
export const LH_SEGMENTED_DEFAULTS: LhSegmentedProps = {
  modelValue: undefined,
  options: [],
  disabled: false,
  block: false,
}

/** 容器 class 列表（share 真源） */
export function getSegmentedClasses(props: LhSegmentedProps): string[] {
  return getSegmentedClassNames({
    disabled: props.disabled,
    block: props.block,
  })
}

/** 归一化选项（share 真源；字符串写法转 label/value） */
export function getSegmentedOptions(options: LhSegmentedInput[]): LhSegmentedNormalized[] {
  return normalizeSegmentedOptions(options)
}

/** 整体禁用态（share 真源：任一选项非禁用则整体可用） */
export function isSegmentedAllDisabled(props: LhSegmentedProps): boolean {
  return isSegmentedDisabled(normalizeSegmentedOptions(props.options), props.disabled)
}

/** 选项 class 列表（选中 / 禁用） */
export function getSegmentedItemClasses(
  item: LhSegmentedNormalized,
  selected: boolean,
): string[] {
  const classes = ['lh-segmented__item']
  if (selected) classes.push('lh-segmented__item--selected')
  if (item.disabled) classes.push('lh-segmented__item--disabled')
  return classes
}

/**
 * 分段控制器根的 aria 属性包（share getSegmentedAria 真源展平）
 *
 * role="radiogroup" + 整组禁用时 aria-disabled；可达名称暂不落图
 * （端上无独立 label 入口，读屏回退选项内联文字，与 alipay 端同口径）。
 */
export interface LhSegmentedRootAria {
  role: string
  disabled: boolean
}

export function getSegmentedRootAria(props: LhSegmentedProps): LhSegmentedRootAria {
  const aria = getSegmentedAria({ disabled: isSegmentedAllDisabled(props) })
  return {
    role: String(aria.role ?? 'radiogroup'),
    disabled: aria['aria-disabled'] === true,
  }
}

/**
 * 分段项的 aria 属性包（share getSegmentedItemAria 真源展平）
 *
 * role="radio" + aria-checked（单选语义）+ 选项禁用时 aria-disabled。
 */
export interface LhSegmentedItemAria {
  role: string
  checked: boolean
  disabled: boolean
}

export function getSegmentedItemAriaAttrs(
  item: LhSegmentedNormalized,
  selected: boolean,
): LhSegmentedItemAria {
  const aria = getSegmentedItemAria({ selected, disabled: item.disabled })
  return {
    role: String(aria.role ?? 'radio'),
    checked: aria['aria-checked'] === true,
    disabled: aria['aria-disabled'] === true,
  }
}
