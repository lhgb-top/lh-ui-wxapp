/**
 * lh-mentions —— @ 提及输入框
 *
 * 输入时以文本末尾为光标位置计算提及上下文（share getMentionContext
 * 真源），活动时展示候选面板；选中写回 `prefix + label + 空格`
 * （share insertMention 真源）。
 *
 * 【aria】文本输入框升级为 combobox 语义（share getMentionsTriggerAria
 * 真源展平）：role=combobox + aria-expanded + aria-haspopup=listbox +
 * aria-controls；面板 role=listbox；选项 role=option + aria-disabled。
 */
import type { WxComponentOptions, WxComponentInstance } from '../../types/wx'
import {
  applyMention,
  buildMaskStyle,
  buildPopperStyle,
  filterMentionsOptions,
  getInitialPopperStyle,
  getMentionOptionAriaAttrs,
  getMentionOptionClasses,
  getMentionsClasses,
  getMentionsListboxAriaAttrs,
  getMentionsTriggerAriaAttrs,
  getTrailingMentionContext,
  LH_MENTIONS_DEFAULTS,
} from './logic'
import type { LhMentionsProps } from './logic'
import type { LhMentionOption } from '@lh-ui/share/lib/core/mentions/types'
import { normalizePropsKeys } from '../../utils/props'
import { getWindowViewport, measurePageRect, measureRect } from '../../utils/measure'
import { nextLhZIndex } from '../../utils/overlay'
import { computePosition } from '@lh-ui/share/lib/core/shared/popper'

interface LhMentionsInstance extends WxComponentInstance {
  triggerId: string
  panelId: string
  buildViewState(): void
  openPanel(): void
  closePanel(): void
  positionPanel(triggerWidth: number | null): Promise<void>
}

/** 实例唯一 id 序号 */
let mentionsSeq = 0

export function createLhMentionsOptions(): WxComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      'model-value': { type: String, value: LH_MENTIONS_DEFAULTS.modelValue },
      options: { type: Array, value: LH_MENTIONS_DEFAULTS.options },
      prefix: { type: String, value: LH_MENTIONS_DEFAULTS.prefix },
      placeholder: { type: String, value: LH_MENTIONS_DEFAULTS.placeholder },
      disabled: { type: Boolean, value: LH_MENTIONS_DEFAULTS.disabled },
      multiline: { type: Boolean, value: LH_MENTIONS_DEFAULTS.multiline },
    },

    data: {
      classes: [] as string[],
      // 文本镜像（受控回写与非受控自驱共用）
      innerValue: '',
      suggestions: [] as Array<{
        option: LhMentionOption
        optionClasses: string[]
        ariaRole: string
        ariaSelected: boolean
        ariaDisabled: boolean
      }>,
      innerVisible: false,
      popperStyle: getInitialPopperStyle(),
      maskStyle: '',
      portalZIndex: 0,
      // 触发器 / 列表盒 aria（share getMentionsTriggerAria 真源展平）
      ariaRole: 'combobox',
      ariaExpanded: false,
      ariaHaspopup: 'listbox',
      ariaControls: '',
      listboxRole: 'listbox',
    },

    observers: {
      'model-value': function (this: LhMentionsInstance, value: string) {
        if (value !== this.data.innerValue) {
          this.setData({ innerValue: value })
          this.buildViewState()
        }
      },
      'options, disabled, multiline, prefix': function (this: LhMentionsInstance) {
        this.buildViewState()
      },
    },

    lifetimes: {
      attached(this: LhMentionsInstance) {
        mentionsSeq += 1
        const seq = mentionsSeq
        this.triggerId = `lh-mentions-trigger-${seq}`
        this.panelId = `lh-mentions-panel-${seq}`
        const props = normalizePropsKeys(this.properties) as unknown as LhMentionsProps
        this.setData({
          innerValue: props.modelValue,
          listboxRole: getMentionsListboxAriaAttrs().role,
        })
        this.buildViewState()
      },
    },

    methods: {
      buildViewState(this: LhMentionsInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhMentionsProps
        const text = String(this.data.innerValue ?? '')
        const context = getTrailingMentionContext(text, props.prefix)
        const options = (props.options ?? []) as LhMentionOption[]
        const filtered = context.active
          ? filterMentionsOptions(options, context.searchText)
          : []
        this.setData({
          classes: getMentionsClasses(props, Boolean(this.data.innerVisible)),
          suggestions: filtered.map((option, index) => {
            const optionAria = getMentionOptionAriaAttrs(option, index)
            return {
              option,
              optionClasses: getMentionOptionClasses(option, false),
              ariaRole: optionAria.role,
              ariaSelected: optionAria.selected,
              ariaDisabled: optionAria.disabled,
            }
          }),
        })
      },
      onInput(this: LhMentionsInstance, event: { detail?: { value?: string } }) {
        const props = normalizePropsKeys(this.properties) as unknown as LhMentionsProps
        if (props.disabled) return
        const value = event.detail?.value ?? ''
        this.setData({ innerValue: value })
        this.triggerEvent('update:model-value', { value })
        this.triggerEvent('change', { value })
        const context = getTrailingMentionContext(value, props.prefix)
        if (context.active) this.openPanel()
        else this.buildViewState()
      },
      openPanel(this: LhMentionsInstance) {
        if (this.data.innerVisible) {
          this.buildViewState()
          return
        }
        const zIndex = nextLhZIndex()
        const triggerAria = getMentionsTriggerAriaAttrs(true, this.panelId)
        this.setData(
          {
            innerVisible: true,
            popperStyle: getInitialPopperStyle(),
            maskStyle: buildMaskStyle(zIndex),
            portalZIndex: zIndex + 1,
            ariaRole: triggerAria.role,
            ariaExpanded: triggerAria.expanded,
            ariaHaspopup: triggerAria.haspopup,
            ariaControls: triggerAria.controls,
          },
          () => {
            this.buildViewState()
            void this.positionPanel(null)
          },
        )
        this.triggerEvent('visible-change', { visible: true })
      },
      closePanel(this: LhMentionsInstance) {
        if (!this.data.innerVisible) return
        const triggerAria = getMentionsTriggerAriaAttrs(false)
        this.setData({
          innerVisible: false,
          popperStyle: getInitialPopperStyle(),
          ariaRole: triggerAria.role,
          ariaExpanded: triggerAria.expanded,
          ariaHaspopup: triggerAria.haspopup,
          ariaControls: triggerAria.controls,
        })
        this.triggerEvent('visible-change', { visible: false })
      },
      async positionPanel(this: LhMentionsInstance, triggerWidth: number | null) {
        const [trigger, panel] = await Promise.all([
          measureRect(this, `#${this.triggerId}`),
          measurePageRect(`#${this.panelId}`),
        ])
        if (!trigger || !panel) {
          console.error('[lh-mentions] 面板度量失败，保持隐藏')
          return
        }
        const position = computePosition(trigger, panel, getWindowViewport(), {
          placement: 'bottom',
        })
        this.setData({
          popperStyle: buildPopperStyle(
            position.top,
            position.left,
            Number(this.data.portalZIndex),
            triggerWidth ?? trigger.width,
          ),
        })
      },
      onMaskTap(this: LhMentionsInstance) {
        this.closePanel()
      },
      noop() {},
      onOptionTap(
        this: LhMentionsInstance,
        event: { currentTarget?: { dataset?: { index?: number | string } } },
      ) {
        const props = normalizePropsKeys(this.properties) as unknown as LhMentionsProps
        const raw = event.currentTarget?.dataset?.index
        const index = typeof raw === 'number' ? raw : Number(raw)
        const suggestions = (this.data.suggestions ?? []) as Array<{
          option: LhMentionOption
        }>
        const entry = suggestions[index]
        if (!entry || entry.option.disabled) return
        const text = String(this.data.innerValue ?? '')
        const context = getTrailingMentionContext(text, props.prefix)
        // share 契约：写回 label（@张三），机器标识 value 经 select 事件传出
        const next = applyMention(text, context, entry.option, props.prefix)
        this.setData({ innerValue: next })
        this.buildViewState()
        this.triggerEvent('update:model-value', { value: next })
        this.triggerEvent('change', { value: next })
        this.triggerEvent('select', { option: entry.option })
        this.closePanel()
      },
    },
  }
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhMentionsOptions())
}
