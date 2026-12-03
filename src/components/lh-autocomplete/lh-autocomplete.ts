/**
 * lh-autocomplete —— 自动补全输入框
 *
 * 输入即过滤（share filterSuggestions 真源）；建议面板 root-portal 承载 +
 * 两帧度量 + 页内透明遮罩。选中回填 label，model-value / change 提交
 * value（share 契约，与 plus / uniapp 一致）。
 *
 * 【aria】触发器 input 落 role="combobox" + aria-expanded +
 * aria-haspopup="listbox" + aria-controls（share
 * getAutocompleteTriggerAria 真源，logic 层展平）；面板 role="listbox"，
 * 选项 role="option" + aria-selected + aria-disabled。
 */
import type { WxComponentOptions, WxComponentInstance } from '../../types/wx'
import {
  buildMaskStyle,
  buildPopperStyle,
  filterAutocompleteSuggestions,
  getAutocompleteClasses,
  getAutocompleteListboxAriaAttrs,
  getAutocompleteOptionAriaAttrs,
  getAutocompleteOptionClasses,
  getAutocompleteTriggerAriaAttrs,
  getAutocompleteValue,
  getInitialPopperStyle,
  LH_AUTOCOMPLETE_DEFAULTS,
} from './logic'
import type { LhAutocompleteProps } from './logic'
import type { LhAutocompleteOption } from '@lh-ui/share/lib/core/autocomplete/types'
import { normalizePropsKeys } from '../../utils/props'
import { getWindowViewport, measurePageRect, measureRect } from '../../utils/measure'
import { nextLhZIndex } from '../../utils/overlay'
import { computePosition } from '@lh-ui/share/lib/core/shared/popper'

interface LhAutocompleteInstance extends WxComponentInstance {
  triggerId: string
  panelId: string
  buildViewState(): void
  openPanel(): void
  closePanel(): void
  positionPanel(triggerWidth: number | null): Promise<void>
}

/** 实例唯一 id 序号 */
let autocompleteSeq = 0

export function createLhAutocompleteOptions(): WxComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      'model-value': { type: String, value: LH_AUTOCOMPLETE_DEFAULTS.modelValue },
      options: { type: Array, value: LH_AUTOCOMPLETE_DEFAULTS.options },
      'case-sensitive': { type: Boolean, value: LH_AUTOCOMPLETE_DEFAULTS.caseSensitive },
      trim: { type: Boolean, value: LH_AUTOCOMPLETE_DEFAULTS.trim },
      placeholder: { type: String, value: LH_AUTOCOMPLETE_DEFAULTS.placeholder },
      disabled: { type: Boolean, value: LH_AUTOCOMPLETE_DEFAULTS.disabled },
      'open-on-focus': { type: Boolean, value: LH_AUTOCOMPLETE_DEFAULTS.openOnFocus },
      placement: { type: String, value: LH_AUTOCOMPLETE_DEFAULTS.placement },
    },

    data: {
      classes: [] as string[],
      // 输入态镜像（受控回写与非受控自驱共用）
      innerValue: '',
      suggestions: [] as Array<{
        option: LhAutocompleteOption
        optionClasses: string[]
        ariaRole: string
        ariaSelected: boolean
        ariaDisabled: boolean
      }>,
      innerVisible: false,
      popperStyle: getInitialPopperStyle(),
      maskStyle: '',
      portalZIndex: 0,
      // 触发器 / 列表盒 aria（share getAutocompleteTriggerAria 真源展平）
      ariaRole: 'combobox',
      ariaExpanded: false,
      ariaHaspopup: 'listbox',
      ariaControls: '',
      listboxRole: 'listbox',
    },

    observers: {
      'model-value': function (this: LhAutocompleteInstance, value: string) {
        if (value !== this.data.innerValue) {
          this.setData({ innerValue: value })
          this.buildViewState()
        }
      },
      'options, case-sensitive, trim, disabled': function (this: LhAutocompleteInstance) {
        this.buildViewState()
      },
    },

    lifetimes: {
      attached(this: LhAutocompleteInstance) {
        autocompleteSeq += 1
        const seq = autocompleteSeq
        this.triggerId = `lh-autocomplete-trigger-${seq}`
        this.panelId = `lh-autocomplete-panel-${seq}`
        const props = normalizePropsKeys(this.properties) as unknown as LhAutocompleteProps
        this.setData({
          innerValue: props.modelValue,
          listboxRole: getAutocompleteListboxAriaAttrs().role,
        })
        this.buildViewState()
      },
    },

    methods: {
      buildViewState(this: LhAutocompleteInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhAutocompleteProps
        const options = (props.options ?? []) as LhAutocompleteOption[]
        const query = String(this.data.innerValue ?? '')
        const filtered = filterAutocompleteSuggestions(options, query, props)
        this.setData({
          classes: getAutocompleteClasses(props, Boolean(this.data.innerVisible)),
          suggestions: filtered.map((option, index) => {
            const selected = String(getAutocompleteValue(option)) === query
            const optionAria = getAutocompleteOptionAriaAttrs(option, selected, index)
            return {
              option,
              optionClasses: getAutocompleteOptionClasses(option, selected),
              ariaRole: optionAria.role,
              ariaSelected: optionAria.selected,
              ariaDisabled: optionAria.disabled,
            }
          }),
        })
      },
      onFocus(this: LhAutocompleteInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhAutocompleteProps
        if (props.disabled) return
        if (props.openOnFocus) this.openPanel()
      },
      onInput(this: LhAutocompleteInstance, event: { detail?: { value?: string } }) {
        const props = normalizePropsKeys(this.properties) as unknown as LhAutocompleteProps
        if (props.disabled) return
        const value = event.detail?.value ?? ''
        this.setData({ innerValue: value })
        this.buildViewState()
        this.triggerEvent('update:model-value', { value })
        this.triggerEvent('change', { value })
        this.openPanel()
      },
      openPanel(this: LhAutocompleteInstance) {
        if (this.data.innerVisible) return
        const zIndex = nextLhZIndex()
        const triggerAria = getAutocompleteTriggerAriaAttrs(true, this.panelId)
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
      closePanel(this: LhAutocompleteInstance) {
        if (!this.data.innerVisible) return
        const triggerAria = getAutocompleteTriggerAriaAttrs(false)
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
      async positionPanel(this: LhAutocompleteInstance, triggerWidth: number | null) {
        const props = normalizePropsKeys(this.properties) as unknown as LhAutocompleteProps
        const [trigger, panel] = await Promise.all([
          measureRect(this, `#${this.triggerId}`),
          measurePageRect(`#${this.panelId}`),
        ])
        if (!trigger || !panel) {
          console.error('[lh-autocomplete] 面板度量失败，保持隐藏')
          return
        }
        const position = computePosition(trigger, panel, getWindowViewport(), {
          placement: props.placement,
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
      onMaskTap(this: LhAutocompleteInstance) {
        this.closePanel()
      },
      noop() {},
      onOptionTap(
        this: LhAutocompleteInstance,
        event: { currentTarget?: { dataset?: { index?: number | string } } },
      ) {
        const raw = event.currentTarget?.dataset?.index
        const index = typeof raw === 'number' ? raw : Number(raw)
        const suggestions = (this.data.suggestions ?? []) as Array<{
          option: LhAutocompleteOption
        }>
        const entry = suggestions[index]
        if (!entry || entry.option.disabled) return
        const value = getAutocompleteValue(entry.option)
        // share 契约：输入框回填 label，model-value / change 提交 value
        this.setData({ innerValue: entry.option.label })
        this.buildViewState()
        this.triggerEvent('update:model-value', { value: String(value) })
        this.triggerEvent('change', { value: String(value) })
        this.triggerEvent('select', { value, option: entry.option })
        this.closePanel()
      },
    },
  }
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhAutocompleteOptions())
}
