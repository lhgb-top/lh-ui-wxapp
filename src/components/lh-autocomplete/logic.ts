/**
 * lh-autocomplete 组件逻辑胶水（引 share core 纯函数）
 *
 * 【契约】与 plus / uniapp 的 Autocomplete props 对齐（端内可行子集）：
 * model-value / options / case-sensitive / trim / placeholder / disabled /
 * open-on-focus / placement。事件 update:model-value / change / select /
 * visible-change。share 的 filterSuggestions / getAutocompleteOptionValue
 * 是真源。
 *
 * 【端内机制】触发器即 `<input class="lh-autocomplete__inner">`（受控值
 * 双绑）；建议面板 root-portal 承载 + 两帧度量（复用 lh-select 的弹层
 * 口径）+ 页内透明遮罩。选中回填 label，model-value / change 提交 value
 * （share 契约，与 plus / uniapp 一致）。
 *
 * 【端内降级登记】
 * - 键盘导航（上下高亮 / Esc / Enter 选中）不接入：MP input 无按键事件，
 *   点击选项即选中
 * - highlight 跟随手势不接入（无键盘高亮态）；aria-activedescendant 不
 *   落图（同 lh-select 口径），触发器展闭 / 选项选中态走 aria 展平
 * - fetch-suggestions 函数类 prop 不接入：过滤统一走 options 静态列表
 *   + share filterSuggestions
 */
import {
  filterSuggestions,
  getAutocompleteListboxAria,
  getAutocompleteOptionAria,
  getAutocompleteOptionValue,
  getAutocompleteTriggerAria,
} from '@lh-ui/share/lib/core/autocomplete/logic'
import type { LhAutocompleteOption } from '@lh-ui/share/lib/core/autocomplete/types'
import type { LhPlacement } from '@lh-ui/share/lib/core/shared/popper'
import { styleToString } from '../../utils/props'

/** autocomplete 组件的属性（端内可行子集） */
export interface LhAutocompleteProps {
  /** 当前值（输入态即查询串；选中后为选项的 value） */
  modelValue: string
  /** 选项（label 展示与输入回填，value 提交；可 disabled） */
  options: LhAutocompleteOption[]
  /** 过滤大小写敏感 */
  caseSensitive: boolean
  /** 过滤前 trim 查询串 */
  trim: boolean
  /** 占位符 */
  placeholder: string
  /** 禁用 */
  disabled: boolean
  /** 聚焦即展开建议面板 */
  openOnFocus: boolean
  /** 弹出方位 */
  placement: LhPlacement
}

/** 默认值与 plus / uniapp 的 withDefaults 一致（端内可行子集） */
export const LH_AUTOCOMPLETE_DEFAULTS: LhAutocompleteProps = {
  modelValue: '',
  options: [],
  caseSensitive: false,
  trim: true,
  placeholder: '',
  disabled: false,
  openOnFocus: true,
  placement: 'bottom',
}

/** 容器 class 列表 */
export function getAutocompleteClasses(
  props: LhAutocompleteProps,
  innerVisible: boolean,
): string[] {
  const classes = ['lh-autocomplete']
  if (props.disabled) classes.push('lh-autocomplete--disabled')
  if (innerVisible) classes.push('lh-autocomplete--visible')
  return classes
}

/** 建议过滤（share filterSuggestions 真源） */
export function filterAutocompleteSuggestions(
  options: LhAutocompleteOption[],
  query: string,
  props: LhAutocompleteProps,
): LhAutocompleteOption[] {
  return filterSuggestions(options, query, {
    caseSensitive: props.caseSensitive,
    trim: props.trim,
  })
}

/** 选项提交值（share getAutocompleteOptionValue 真源） */
export function getAutocompleteValue(option: LhAutocompleteOption): string | number {
  return getAutocompleteOptionValue(option)
}

/** 选项 class 列表 */
export function getAutocompleteOptionClasses(
  option: LhAutocompleteOption,
  selected: boolean,
): string[] {
  const classes = ['lh-autocomplete__option']
  if (selected) classes.push('lh-autocomplete__option--selected')
  if (option.disabled) classes.push('lh-autocomplete__option--disabled')
  return classes
}

/** 弹层初始 style（隐藏占位） */
export function getInitialPopperStyle(): string {
  return styleToString({
    position: 'fixed',
    top: '0',
    left: '0',
    visibility: 'hidden',
    'pointer-events': 'auto',
  })
}

/** 弹层最终 style（度量结果 + 触发器宽度） */
export function buildPopperStyle(
  top: number,
  left: number,
  zIndex: number,
  triggerWidth: number | null,
): string {
  const width = triggerWidth ? `width: ${Math.round(triggerWidth)}px;` : ''
  return `${styleToString({
    position: 'fixed',
    top: `${Math.round(top)}px`,
    left: `${Math.round(left)}px`,
    visibility: 'visible',
    'pointer-events': 'auto',
    'z-index': String(zIndex),
  })} ${width}`
}

/** 遮罩 style */
export function buildMaskStyle(zIndex: number): string {
  return styleToString({
    position: 'fixed',
    top: '0',
    left: '0',
    width: '100%',
    height: '100%',
    'z-index': String(zIndex),
  })
}

/**
 * 触发器的 aria 属性包（share getAutocompleteTriggerAria 真源展平）
 *
 * role="combobox" + aria-expanded + aria-haspopup="listbox" +
 * aria-controls（指向建议面板 id，未渲染时空串不引用）。端上无键盘
 * 高亮，aria-activedescendant 不落图（同 lh-select 口径）。
 */
export interface LhAutocompleteTriggerAria {
  role: string
  expanded: boolean
  haspopup: string
  controls: string
}

export function getAutocompleteTriggerAriaAttrs(
  visible: boolean,
  panelId?: string,
): LhAutocompleteTriggerAria {
  const aria = getAutocompleteTriggerAria({
    visible,
    listboxId: panelId,
    highlightedIndex: -1,
  })
  return {
    role: typeof aria.role === 'string' ? String(aria.role) : 'combobox',
    expanded: aria['aria-expanded'] === true,
    haspopup: typeof aria['aria-haspopup'] === 'string' ? String(aria['aria-haspopup']) : '',
    controls: typeof aria['aria-controls'] === 'string' ? String(aria['aria-controls']) : '',
  }
}

/**
 * 建议面板（列表盒）的 aria 属性包（share getAutocompleteListboxAria
 * 真源展平）：role="listbox"，已由面板 view 承载 id 时输出之。
 */
export interface LhAutocompleteListboxAria {
  role: string
}

export function getAutocompleteListboxAriaAttrs(): LhAutocompleteListboxAria {
  const aria = getAutocompleteListboxAria(undefined)
  return { role: typeof aria.role === 'string' ? String(aria.role) : 'listbox' }
}

/**
 * 建议项的 aria 属性包（share getAutocompleteOptionAria 真源展平）：
 * role="option" + aria-selected（端上以「选项值 === 当前查询串」为
 * 选中态，无键盘高亮）+ aria-disabled
 */
export interface LhAutocompleteOptionAria {
  role: string
  selected: boolean
  disabled: boolean
}

export function getAutocompleteOptionAriaAttrs(
  option: LhAutocompleteOption,
  selected: boolean,
  index: number,
): LhAutocompleteOptionAria {
  const aria = getAutocompleteOptionAria({
    highlighted: selected,
    disabled: !!option.disabled,
    index,
  })
  return {
    role: 'option',
    selected: aria['aria-selected'] === true,
    disabled: aria['aria-disabled'] === true,
  }
}
