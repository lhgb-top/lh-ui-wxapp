/**
 * lh-input-tag —— 标签输入框
 *
 * 标签行 + 内联输入框：enter 走软键盘完成键，comma / space 走输入值尾字符
 * 判定（MP 无按键事件）；提交 / 删除全部走 share core 纯函数。
 *
 * 【aria】输入框落 aria-label（share locales inputTag.label 真源）；
 * 标签删除按钮落 role=button + aria-label（ariaLabels.removeTag 兜底）。
 */
import type { WxComponentOptions, WxComponentInstance } from '../../types/wx'
import {
  commitInputTag,
  endsWithTrigger,
  getInputTagAriaLabel,
  getInputTagClasses,
  getInputTagRemoveAriaLabel,
  LH_INPUT_TAG_DEFAULTS,
  normalizeTrigger,
  removeTag,
  stripTrailingTrigger,
} from './logic'
import type { LhInputTagProps } from './logic'
import { normalizePropsKeys } from '../../utils/props'

interface LhInputTagInstance extends WxComponentInstance {
  buildViewState(): void
  commitDraft(input: string, fromTrailingTrigger: boolean): void
}

export function createLhInputTagOptions(): WxComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      'model-value': { type: Array, value: LH_INPUT_TAG_DEFAULTS.modelValue },
      trigger: { type: String, value: LH_INPUT_TAG_DEFAULTS.trigger },
      placeholder: { type: String, value: LH_INPUT_TAG_DEFAULTS.placeholder },
      max: { type: Number, value: LH_INPUT_TAG_DEFAULTS.max },
      'allow-duplicate': { type: Boolean, value: LH_INPUT_TAG_DEFAULTS.allowDuplicate },
      readonly: { type: Boolean, value: LH_INPUT_TAG_DEFAULTS.readonly },
      disabled: { type: Boolean, value: LH_INPUT_TAG_DEFAULTS.disabled },
    },

    data: {
      classes: [] as string[],
      // 镜像：受控回写与非受控自驱共用（model-value observer 同步父级新值）
      innerTags: [] as string[],
      draft: '',
      showClose: true,
      // 输入框 / 删除按钮可达名称（share locales 真源）
      ariaLabel: '',
      removeTagLabel: '',
    },

    observers: {
      'model-value': function (this: LhInputTagInstance, value: string[]) {
        this.setData({ innerTags: Array.isArray(value) ? value.slice() : [] })
      },
      'trigger, max, allow-duplicate, readonly, disabled': function (
        this: LhInputTagInstance,
      ) {
        this.buildViewState()
      },
    },

    lifetimes: {
      attached(this: LhInputTagInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhInputTagProps
        this.setData({
          innerTags: Array.isArray(props.modelValue) ? props.modelValue.slice() : [],
        })
        this.buildViewState()
      },
    },

    methods: {
      buildViewState(this: LhInputTagInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhInputTagProps
        this.setData({
          classes: getInputTagClasses(props),
          showClose: !props.readonly && !props.disabled,
          ariaLabel: getInputTagAriaLabel(),
          removeTagLabel: getInputTagRemoveAriaLabel(),
        })
      },
      onInput(this: LhInputTagInstance, event: { detail?: { value?: string } }) {
        const props = normalizePropsKeys(this.properties) as unknown as LhInputTagProps
        const value = event.detail?.value ?? ''
        const trigger = normalizeTrigger(props.trigger)
        // comma / space：完成态输入以触发字符结尾即提交（尾字符消费输入）
        if (endsWithTrigger(value, trigger)) {
          this.setData({ draft: value })
          this.commitDraft(stripTrailingTrigger(value), true)
          return
        }
        this.setData({ draft: value })
      },
      onConfirm(this: LhInputTagInstance) {
        this.commitDraft(String(this.data.draft ?? ''), false)
      },
      commitDraft(this: LhInputTagInstance, input: string, fromTrailingTrigger: boolean) {
        const props = normalizePropsKeys(this.properties) as unknown as LhInputTagProps
        if (props.readonly || props.disabled) return
        const tags = (this.data.innerTags as string[]).slice()
        const result = commitInputTag(tags, input, props)
        if (result.inserted) {
          this.setData({ innerTags: result.tags, draft: '' })
          this.triggerEvent('update:model-value', { value: result.tags })
          this.triggerEvent('change', { value: result.tags })
          this.triggerEvent('add', { tag: input.trim() })
          this.buildViewState()
          return
        }
        // 尾字符触发时输入已被消费（逗号 / 空格不应留在输入框）：失败清回待提交文本
        if (fromTrailingTrigger) {
          this.setData({ draft: input })
        }
      },
      onTagRemove(
        this: LhInputTagInstance,
        event: { currentTarget?: { dataset?: { index?: number | string } } },
      ) {
        const props = normalizePropsKeys(this.properties) as unknown as LhInputTagProps
        if (props.readonly || props.disabled) return
        const raw = event.currentTarget?.dataset?.index
        const index = typeof raw === 'number' ? raw : Number(raw)
        if (!Number.isInteger(index)) return
        const tags = (this.data.innerTags as string[]).slice()
        const removed = tags[index]
        const next = removeTag(tags, index)
        if (next === tags) return
        this.setData({ innerTags: next })
        this.triggerEvent('update:model-value', { value: next })
        this.triggerEvent('change', { value: next })
        this.triggerEvent('remove', { tag: removed })
        this.buildViewState()
      },
      noop() {},
    },
  }
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhInputTagOptions())
}
