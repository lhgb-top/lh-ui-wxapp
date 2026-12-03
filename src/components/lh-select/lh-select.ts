/**
 * lh-select —— 下拉选择器
 *
 * 结构对齐 share styles/select：触发器（label + 箭头 + 清除）+ 弹层
 * （filterable 输入 + scroll-view 选项列表，root-portal 承载，宽度匹配
 * 触发器）+ 页内透明遮罩。点击选项即选中关闭（键盘导航不启用）。
 *
 * 【aria】触发器落 role="combobox" + aria-expanded + aria-haspopup="listbox"
 * + aria-controls（share getSelectTriggerAria 真源，logic 层展平）。
 */
import type { WxComponentOptions, WxComponentInstance } from '../../types/wx'
import {
  buildMaskStyle,
  buildPopperStyle,
  filterSelectOptions,
  getInitialPopperStyle,
  getSelectClasses,
  getSelectDisplayLabel,
  getSelectOptionClasses,
  getSelectTriggerAriaAttrs,
  LH_SELECT_DEFAULTS,
} from './logic'
import type { LhSelectProps } from './logic'
import type { LhSelectOption } from '@lh-ui/share/lib/core/select/types'
import { normalizePropsKeys } from '../../utils/props'
import { getWindowViewport, measurePageRect, measureRect } from '../../utils/measure'
import { nextLhZIndex } from '../../utils/overlay'
import { computePosition } from '@lh-ui/share/lib/core/shared/popper'

interface LhSelectInstance extends WxComponentInstance {
  triggerId: string
  panelId: string
  buildViewState(): void
  openPanel(): void
  closePanel(): void
  positionPanel(triggerWidth: number | null): Promise<void>
}

/** 实例唯一 id 序号 */
let selectSeq = 0

export function createLhSelectOptions(): WxComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      'model-value': { type: null, value: LH_SELECT_DEFAULTS.modelValue },
      options: { type: Array, value: LH_SELECT_DEFAULTS.options },
      size: { type: String, value: LH_SELECT_DEFAULTS.size },
      disabled: { type: Boolean, value: LH_SELECT_DEFAULTS.disabled },
      clearable: { type: Boolean, value: LH_SELECT_DEFAULTS.clearable },
      placeholder: { type: String, value: LH_SELECT_DEFAULTS.placeholder },
      filterable: { type: Boolean, value: LH_SELECT_DEFAULTS.filterable },
      placement: { type: String, value: LH_SELECT_DEFAULTS.placement },
    },

    data: {
      classes: [] as string[],
      displayLabel: '',
      innerVisible: false,
      keyword: '',
      filtered: [] as Array<{ option: LhSelectOption; optionClasses: string[] }>,
      popperStyle: getInitialPopperStyle(),
      maskStyle: '',
      portalZIndex: 0,
      ariaRole: 'combobox',
      ariaExpanded: false,
      ariaHaspopup: 'listbox',
      ariaControls: '',
    },

    observers: {
      'model-value, options, size, disabled, clearable, placeholder': function (
        this: LhSelectInstance,
      ) {
        this.buildViewState()
      },
    },

    lifetimes: {
      attached(this: LhSelectInstance) {
        selectSeq += 1
        const seq = selectSeq
        this.triggerId = `lh-select-trigger-${seq}`
        this.panelId = `lh-select-panel-${seq}`
        this.buildViewState()
      },
    },

    methods: {
      buildViewState(this: LhSelectInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhSelectProps
        const options = (props.options ?? []) as LhSelectOption[]
        const filtered = filterSelectOptions(options, String(this.data.keyword ?? ''))
        this.setData({
          classes: getSelectClasses(props, Boolean(this.data.innerVisible)),
          displayLabel: getSelectDisplayLabel(props),
          filtered: filtered.map((option) => ({
            option,
            optionClasses: getSelectOptionClasses(option, option.value === props.modelValue),
          })),
        })
      },
      onTriggerTap(this: LhSelectInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhSelectProps
        if (props.disabled) return
        if (this.data.innerVisible) this.closePanel()
        else this.openPanel()
      },
      openPanel(this: LhSelectInstance) {
        if (this.data.innerVisible) return
        const zIndex = nextLhZIndex()
        const aria = getSelectTriggerAriaAttrs(true, this.panelId)
        this.setData(
          {
            innerVisible: true,
            keyword: '',
            popperStyle: getInitialPopperStyle(),
            maskStyle: buildMaskStyle(zIndex),
            portalZIndex: zIndex + 1,
            ariaRole: aria.role,
            ariaExpanded: aria.expanded,
            ariaHaspopup: aria.haspopup,
            ariaControls: aria.controls,
          },
          () => {
            this.buildViewState()
            void this.positionPanel(null)
          },
        )
        this.triggerEvent('visible-change', { visible: true })
      },
      closePanel(this: LhSelectInstance) {
        if (!this.data.innerVisible) return
        const aria = getSelectTriggerAriaAttrs(false)
        this.setData({
          innerVisible: false,
          popperStyle: getInitialPopperStyle(),
          ariaRole: aria.role,
          ariaExpanded: aria.expanded,
          ariaHaspopup: aria.haspopup,
          ariaControls: aria.controls,
        })
        this.triggerEvent('visible-change', { visible: false })
      },
      async positionPanel(this: LhSelectInstance, triggerWidth: number | null) {
        const props = normalizePropsKeys(this.properties) as unknown as LhSelectProps
        const [trigger, panel] = await Promise.all([
          measureRect(this, `#${this.triggerId}`),
          measurePageRect(`#${this.panelId}`),
        ])
        if (!trigger || !panel) {
          console.error('[lh-select] 面板度量失败，保持隐藏')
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
      onMaskTap(this: LhSelectInstance) {
        this.closePanel()
      },
      noop() {},
      onKeywordInput(this: LhSelectInstance, event: { detail?: { value?: string } }) {
        this.setData({ keyword: event.detail?.value ?? '' })
        this.buildViewState()
      },
      onOptionTap(
        this: LhSelectInstance,
        event: { currentTarget?: { dataset?: { value?: string | number } } },
      ) {
        const props = normalizePropsKeys(this.properties) as unknown as LhSelectProps
        const value = event.currentTarget?.dataset?.value
        const options = (props.options ?? []) as LhSelectOption[]
        const target = options.find((option) => option.value === value)
        if (!target || target.disabled) return
        this.triggerEvent('update:model-value', { value: target.value })
        this.triggerEvent('change', { value: target.value })
        this.closePanel()
        this.buildViewState()
      },
      onClearTap(this: LhSelectInstance) {
        this.triggerEvent('update:model-value', { value: undefined })
        this.triggerEvent('change', { value: undefined })
        this.buildViewState()
      },
    },
  }
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhSelectOptions())
}
