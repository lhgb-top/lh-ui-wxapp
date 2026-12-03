/**
 * lh-mentions 组件逻辑胶水（引 share core 纯函数）
 *
 * 【契约】与 plus / uniapp 的 Mentions props 对齐（端内可行子集）：
 * model-value / options / prefix / placeholder / disabled / multiline。
 * 事件 update:model-value / change / select。share 的 getMentionContext /
 * insertMention / filterMentionOptions / getMentions 是真源。
 *
 * 【端内机制】输入框（multiline 走 textarea）输入时以「文本末尾」作为
 * 光标位置（MP input 不暴露真实光标位置）计算提及上下文，活动时展示
 * 建议面板（root-portal 承载 + 两帧度量 + 页内透明遮罩）；选中写回
 * `prefix + label + 空格`（share insertMention 真源）。
 *
 * 【端内降级登记】
 * - 光标位置不可读取：MP input 的 bindinput 不携带光标位置，一律以文本
 *   末尾作为光标（仅支持「在文本尾部 @ 触发」的形态，光标中间位置的
 *   @ 触发不支持，与 uniapp MP 分支同口径）
 * - 键盘导航不接入（MP 无键盘事件）；aria-activedescendant 不落图
 *   （无键盘高亮态，同 lh-select 口径），触发器展闭 / 选项禁用态走
 *   aria 展平
 */
import {
  filterMentionOptions,
  getMentionContext,
  getMentions,
  getMentionsListboxAria,
  getMentionOptionAria,
  getMentionsTriggerAria,
  insertMention,
} from '@lh-ui/share/lib/core/mentions/logic'
import type {
  LhMentionContext,
  LhMentionOption,
} from '@lh-ui/share/lib/core/mentions/types'
import { styleToString } from '../../utils/props'

/** mentions 组件的属性（端内可行子集） */
export interface LhMentionsProps {
  /** 当前文本（含 @ 片段） */
  modelValue: string
  /** 候选成员（label 展示与写回文本，value 为机器标识；可 disabled） */
  options: LhMentionOption[]
  /** 触发字符（默认 '@'） */
  prefix: string
  /** 占位符 */
  placeholder: string
  /** 禁用 */
  disabled: boolean
  /** 多行（textarea 形态） */
  multiline: boolean
}

/** 默认值与 plus / uniapp 的 withDefaults 一致（端内可行子集） */
export const LH_MENTIONS_DEFAULTS: LhMentionsProps = {
  modelValue: '',
  options: [],
  prefix: '@',
  placeholder: '',
  disabled: false,
  multiline: false,
}

/** 容器 class 列表 */
export function getMentionsClasses(
  props: LhMentionsProps,
  innerVisible: boolean,
): string[] {
  const classes = ['lh-mentions']
  if (props.disabled) classes.push('lh-mentions--disabled')
  if (innerVisible) classes.push('lh-mentions--visible')
  return classes
}

/**
 * 提及上下文（share getMentionContext 真源）：端内光标位置恒取文本末尾
 * （MP 不可读取真实光标，见端内降级）。
 */
export function getTrailingMentionContext(
  text: string,
  prefix: string,
): LhMentionContext {
  return getMentionContext(text, text.length, prefix)
}

/** 建议过滤（share filterMentionOptions 真源） */
export function filterMentionsOptions(
  options: LhMentionOption[],
  searchText: string,
): LhMentionOption[] {
  return filterMentionOptions(options, searchText)
}

/** 建议面板选中写回（share insertMention 真源，返回新文本） */
export function applyMention(
  text: string,
  context: LhMentionContext,
  option: LhMentionOption,
  prefix: string,
): string {
  return insertMention(text, context, option, prefix).text
}

/** 从文本提取全部已完成提及（share getMentions 真源） */
export function extractMentions(text: string, prefix: string): string[] {
  return getMentions(text, prefix)
}

/** 选项 class 列表 */
export function getMentionOptionClasses(
  option: LhMentionOption,
  selected: boolean,
): string[] {
  const classes = ['lh-mentions__option']
  if (selected) classes.push('lh-mentions__option--selected')
  if (option.disabled) classes.push('lh-mentions__option--disabled')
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
 * 触发器（文本输入框）的 aria 属性包（share getMentionsTriggerAria
 * 真源展平）：role="combobox" + aria-expanded + aria-haspopup="listbox"
 * + aria-controls（指向建议面板 id）。端上无键盘高亮，
 * aria-activedescendant 不落图（同 autocomplete 口径）。
 */
export interface LhMentionsTriggerAria {
  role: string
  expanded: boolean
  haspopup: string
  controls: string
}

export function getMentionsTriggerAriaAttrs(
  visible: boolean,
  panelId?: string,
): LhMentionsTriggerAria {
  const aria = getMentionsTriggerAria({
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
 * 建议面板（列表盒）的 aria 属性包（share getMentionsListboxAria 真源
 * 展平）：role="listbox"。
 */
export interface LhMentionsListboxAria {
  role: string
}

export function getMentionsListboxAriaAttrs(): LhMentionsListboxAria {
  const aria = getMentionsListboxAria(undefined)
  return { role: typeof aria.role === 'string' ? String(aria.role) : 'listbox' }
}

/**
 * 建议项的 aria 属性包（share getMentionOptionAria 真源展平）：
 * role="option" + aria-selected + aria-disabled（端上无键盘高亮，
 * 选中态恒 false，与 uniapp MP 分支口径一致）。
 */
export interface LhMentionOptionAria {
  role: string
  selected: boolean
  disabled: boolean
}

export function getMentionOptionAriaAttrs(
  option: LhMentionOption,
  index: number,
): LhMentionOptionAria {
  const aria = getMentionOptionAria({ highlighted: false, disabled: !!option.disabled, index })
  return {
    role: 'option',
    selected: aria['aria-selected'] === true,
    disabled: aria['aria-disabled'] === true,
  }
}

