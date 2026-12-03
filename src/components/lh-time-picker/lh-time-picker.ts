/**
 * lh-time-picker —— 时间选择器
 *
 * 面板为三列 scroll-view（时 / 分 / 秒，format 含 ss 才渲染秒列），
 * scroll-into-view 锚点定位到当前选中项；root-portal 承载 + 两帧度量 +
 * 页内透明遮罩。两步提交（列内点选 → 确定）与 uniapp 端一致。
 */
import type { WxComponentOptions, WxComponentInstance } from '../../types/wx'
import {
  buildConfirmValue,
  buildHourColumn,
  buildMaskStyle,
  buildMinuteColumn,
  buildPopperStyle,
  buildSecondColumn,
  buildTimeColumnArias,
  extractInitialTime,
  getEffectiveHourRange,
  getInitialPopperStyle,
  getTimePickerClasses,
  getTimePickerDisplayText,
  getTimePickerPlaceholder,
  getTimePickerTriggerAriaAttrs,
  LH_TIME_PICKER_DEFAULTS,
  showSecondColumn,
} from './logic'
import type { LhTimePickerProps } from './logic'
import { normalizePropsKeys } from '../../utils/props'
import { getWindowViewport, measurePageRect, measureRect } from '../../utils/measure'
import { nextLhZIndex } from '../../utils/overlay'
import { getLhText, onLhLocaleChange } from '../../utils/locale'
import { computePosition } from '@lh-ui/share/lib/core/shared/popper'

interface LhTimePickerInstance extends WxComponentInstance {
  triggerId: string
  panelId: string
  localeUnsubscribe: (() => void) | undefined
  buildViewState(): void
  buildTexts(): void
  refreshColumns(): void
  openPanel(): void
  closePanel(): void
  positionPanel(): Promise<void>
}

/** 实例唯一 id 序号 */
let timePickerSeq = 0

export function createLhTimePickerOptions(): WxComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      'model-value': { type: null, value: LH_TIME_PICKER_DEFAULTS.modelValue },
      size: { type: String, value: LH_TIME_PICKER_DEFAULTS.size },
      disabled: { type: Boolean, value: LH_TIME_PICKER_DEFAULTS.disabled },
      clearable: { type: Boolean, value: LH_TIME_PICKER_DEFAULTS.clearable },
      placeholder: { type: String, value: LH_TIME_PICKER_DEFAULTS.placeholder },
      format: { type: String, value: LH_TIME_PICKER_DEFAULTS.format },
      readonly: { type: Boolean, value: LH_TIME_PICKER_DEFAULTS.readonly },
      start: { type: Number, value: LH_TIME_PICKER_DEFAULTS.start },
      end: { type: Number, value: LH_TIME_PICKER_DEFAULTS.end },
      'step-hour': { type: Number, value: LH_TIME_PICKER_DEFAULTS.stepHour },
      'step-minute': { type: Number, value: LH_TIME_PICKER_DEFAULTS.stepMinute },
      'step-second': { type: Number, value: LH_TIME_PICKER_DEFAULTS.stepSecond },
    },

    data: {
      classes: [] as string[],
      displayText: '',
      displayPlaceholder: '',
      showClear: false,
      showSecond: true,
      innerVisible: false,
      hour: 0,
      minute: 0,
      second: 0,
      hourColumn: [] as Array<{ value: number; text: string; classes: string }>,
      minuteColumn: [] as Array<{ value: number; text: string; classes: string }>,
      secondColumn: [] as Array<{ value: number; text: string; classes: string }>,
      hourScrollTarget: '',
      minuteScrollTarget: '',
      secondScrollTarget: '',
      texts: {
        now: '此刻',
        confirm: '确定',
      },
      popperStyle: getInitialPopperStyle(),
      maskStyle: '',
      portalZIndex: 0,
      ariaExpanded: false,
      ariaHaspopup: 'dialog',
      ariaControls: '',
      columnArias: buildTimeColumnArias(),
    },

    observers: {
      'model-value, size, disabled, clearable, placeholder, format, readonly, start, end, step-hour, step-minute, step-second':
        function (this: LhTimePickerInstance) {
          this.buildViewState()
          if (this.data.innerVisible) this.refreshColumns()
        },
    },

    lifetimes: {
      attached(this: LhTimePickerInstance) {
        timePickerSeq += 1
        const seq = timePickerSeq
        this.triggerId = `lh-time-picker-trigger-${seq}`
        this.panelId = `lh-time-picker-panel-${seq}`
        this.buildTexts()
        // locale 变更 → 文案重算（订阅一次，detached 退订）
        this.localeUnsubscribe = onLhLocaleChange(() => this.buildTexts())
        this.buildViewState()
      },
      detached(this: LhTimePickerInstance) {
        this.localeUnsubscribe?.()
        this.localeUnsubscribe = undefined
      },
    },

    methods: {
      /** 文案重算（share 语言包真源） */
      buildTexts(this: LhTimePickerInstance) {
        this.setData({
          texts: {
            now: getLhText('timepicker.now', '此刻'),
            confirm: getLhText('timepicker.confirm', '确定'),
          },
        })
      },
      buildViewState(this: LhTimePickerInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhTimePickerProps
        const time = extractInitialTime(props)
        const hasValue = props.modelValue !== null && props.modelValue !== undefined
        this.setData({
          classes: getTimePickerClasses(props, Boolean(this.data.innerVisible)),
          displayText: getTimePickerDisplayText(time.hour, time.minute, time.second, props),
          displayPlaceholder: getTimePickerPlaceholder(props),
          showClear: props.clearable && !props.disabled && !props.readonly && hasValue,
          showSecond: showSecondColumn(props),
        })
      },
      refreshColumns(this: LhTimePickerInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhTimePickerProps
        const hour = Number(this.data.hour)
        const minute = Number(this.data.minute)
        const second = Number(this.data.second)
        this.setData({
          hourColumn: buildHourColumn(props, hour),
          minuteColumn: buildMinuteColumn(props, minute),
          secondColumn: buildSecondColumn(props, second),
          hourScrollTarget: `${this.panelId}-hour-${hour}`,
          minuteScrollTarget: `${this.panelId}-minute-${minute}`,
          secondScrollTarget: `${this.panelId}-second-${second}`,
        })
      },
      onTriggerTap(this: LhTimePickerInstance) {
        if (this.data.innerVisible) this.closePanel()
        else this.openPanel()
      },
      openPanel(this: LhTimePickerInstance) {
        if (this.data.innerVisible) return
        const props = normalizePropsKeys(this.properties) as unknown as LhTimePickerProps
        if (props.disabled || props.readonly) return
        const time = extractInitialTime(props)
        const range = getEffectiveHourRange(props)
        // 超范围的小时收敛回可选区间（默认全量程时保持原值）
        const hour = Math.min(Math.max(time.hour, range.start), range.end)
        const zIndex = nextLhZIndex()
        const aria = getTimePickerTriggerAriaAttrs(true, this.panelId)
        this.setData(
          {
            innerVisible: true,
            hour,
            minute: time.minute,
            second: time.second,
            popperStyle: getInitialPopperStyle(),
            maskStyle: buildMaskStyle(zIndex),
            portalZIndex: zIndex + 1,
            ariaExpanded: aria.expanded,
            ariaHaspopup: aria.haspopup,
            ariaControls: aria.controls,
          },
          () => {
            this.refreshColumns()
            this.buildViewState()
            void this.positionPanel()
          },
        )
      },
      closePanel(this: LhTimePickerInstance) {
        if (!this.data.innerVisible) return
        const aria = getTimePickerTriggerAriaAttrs(false)
        this.setData({
          innerVisible: false,
          popperStyle: getInitialPopperStyle(),
          ariaExpanded: aria.expanded,
          ariaHaspopup: aria.haspopup,
          ariaControls: aria.controls,
        })
      },
      async positionPanel(this: LhTimePickerInstance) {
        const [trigger, panel] = await Promise.all([
          measureRect(this, `#${this.triggerId}`),
          measurePageRect(`#${this.panelId}`),
        ])
        if (!trigger || !panel) {
          console.error('[lh-time-picker] 面板度量失败，保持隐藏')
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
          ),
        })
      },
      onMaskTap(this: LhTimePickerInstance) {
        this.closePanel()
      },
      noop() {},
      /** 列项点击：直接落位（面板不关，确认走底部按钮） */
      onColumnItemTap(
        this: LhTimePickerInstance,
        event: { currentTarget?: { dataset?: { type?: string; value?: number } } },
      ) {
        const { type, value } = event.currentTarget?.dataset ?? {}
        if (typeof value !== 'number') return
        if (type === 'hour') this.setData({ hour: value }, () => this.refreshColumns())
        else if (type === 'minute') this.setData({ minute: value }, () => this.refreshColumns())
        else if (type === 'second') this.setData({ second: value }, () => this.refreshColumns())
      },
      /** 此刻：收敛到 start/end 范围内 */
      onNowTap(this: LhTimePickerInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhTimePickerProps
        const range = getEffectiveHourRange(props)
        const now = new Date()
        this.setData(
          {
            hour: Math.min(Math.max(now.getHours(), range.start), range.end),
            minute: now.getMinutes(),
            second: now.getSeconds(),
          },
          () => {
            this.refreshColumns()
            this.buildViewState()
          },
        )
      },
      onConfirmTap(this: LhTimePickerInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhTimePickerProps
        const value = buildConfirmValue(
          props,
          Number(this.data.hour),
          Number(this.data.minute),
          Number(this.data.second),
        )
        if (!value) return
        this.triggerEvent('update:model-value', { value })
        this.triggerEvent('change', { value })
        this.closePanel()
        this.buildViewState()
      },
      onClearTap(this: LhTimePickerInstance) {
        this.triggerEvent('update:model-value', { value: null })
        this.triggerEvent('change', { value: null })
        this.buildViewState()
      },
    },
  }
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhTimePickerOptions())
}
