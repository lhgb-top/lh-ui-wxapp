/**
 * lh-input-tag 组件逻辑胶水（引 share core 纯函数）
 *
 * 【契约】与 plus / uniapp 的 InputTag props 对齐（端内可行子集）：
 * model-value / trigger / placeholder / max / allow-duplicate / readonly /
 * disabled。事件 update:model-value / change / add / remove。share 的
 * insertInputTag / removeInputTag / getInputTagClassNames 是真源。
 *
 * 【端内机制】标签行 + 内联 `<input>`：enter 走 bindconfirm（软键盘完成
 * 键），comma / space 走输入值尾字符判定（MP 无按键事件，`<input>` 不
 * 暴露 keydown）；标签删除走 tag-close 点击（backspace 删尾标签不接入，
 * 同按键限制）。
 *
 * 【端内降级登记】
 * - 键盘导航 / backspace 删尾标签不接入：MP input 无按键事件
 * - trigger=space 与输入法选词的冲突以尾字符 ' ' 判定（仅完成态文本可
 *   触发，输入法组词期间不触发）
 * - 过渡动效不绑定
 */
import {
  getInputTagClassNames,
  insertInputTag,
  isValidInputTagTrigger,
  removeInputTag,
} from '@lh-ui/share/lib/core/input-tag/logic'
import type { LhInputTagTrigger } from '@lh-ui/share/lib/core/input-tag/types'
import { getLhText } from '../../utils/locale'

/** 输入框可达名称（share locales inputTag.label 真源，兜底「标签输入」） */
export function getInputTagAriaLabel(): string {
  return getLhText('inputTag.label', '标签输入')
}

/** 单标签删除按钮的无障碍名称（ariaLabels.removeTag 键走兜底文案） */
export function getInputTagRemoveAriaLabel(): string {
  return getLhText('ariaLabels.removeTag', '移除标签')
}

/** input-tag 组件的属性（端内可行子集） */
export interface LhInputTagProps {
  /** 当前标签（受控：非空时同步回镜像，空数组等价非受控初值） */
  modelValue: string[]
  /** 提交触发键：enter（完成键）/ comma / space */
  trigger: string
  /** 占位符 */
  placeholder: string
  /** 标签上限（非正数不限制） */
  max: number
  /** 允许重复标签 */
  allowDuplicate: boolean
  /** 只读（不生成标签、不渲染输入框与关闭按钮） */
  readonly: boolean
  /** 禁用 */
  disabled: boolean
}

/** 默认值与 plus / uniapp 的 withDefaults 一致（端内可行子集） */
export const LH_INPUT_TAG_DEFAULTS: LhInputTagProps = {
  modelValue: [],
  trigger: 'enter',
  placeholder: '',
  max: 0,
  allowDuplicate: false,
  readonly: false,
  disabled: false,
}

/** 容器 class 列表（share getInputTagClassNames 真源） */
export function getInputTagClasses(props: LhInputTagProps): string[] {
  return getInputTagClassNames({
    max: props.max,
    allowDuplicate: props.allowDuplicate,
    readonly: props.readonly,
    disabled: props.disabled,
  })
}

/** 提交触发键归一（非白名单值回退 enter，share isValidInputTagTrigger 真源） */
export function normalizeTrigger(trigger: string): LhInputTagTrigger {
  return isValidInputTagTrigger(trigger) ? trigger : 'enter'
}

/**
 * 尾字符触发判定（MP 无按键事件）：trigger 为 comma / space 时，
 * 完成态输入值以触发字符结尾即提交。
 */
export function endsWithTrigger(value: string, trigger: LhInputTagTrigger): boolean {
  if (trigger === 'enter') return false
  return value.length > 0 && value.endsWith(trigger === 'comma' ? ',' : ' ')
}

/** 剥离尾触发字符后的待提交文本 */
export function stripTrailingTrigger(value: string): string {
  return value.slice(0, -1)
}

/** 提交一个标签（share insertInputTag 真源） */
export function commitInputTag(
  tags: string[],
  input: string,
  props: LhInputTagProps,
) {
  return insertInputTag(tags, input, {
    max: props.max,
    allowDuplicate: props.allowDuplicate,
    readonly: props.readonly,
    disabled: props.disabled,
  })
}

/** 删除指定下标标签（share removeInputTag 真源） */
export function removeTag(tags: string[], index: number): string[] {
  return removeInputTag(tags, index)
}
