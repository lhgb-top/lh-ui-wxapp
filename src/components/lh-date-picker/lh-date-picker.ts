/**
 * lh-date-picker —— 日期选择器
 *
 * 面板为 view 自绘三视图（日期 7 列网格 ⇄ 月份 12 格 ⇄ 年份 12 格，
 * 点标题逐级下钻），root-portal 承载 + 两帧度量 + 页内透明遮罩。
 * 两步提交（tempSelection → 确定）与 uniapp 端一致。
 *
 * 【aria】触发器落 aria-expanded + aria-haspopup="dialog" + aria-controls
 * （share getDatePickerTriggerAria 真源，logic 层展平）；面板容器 aria-role="dialog"。
 */
import type { WxComponentOptions, WxComponentInstance } from '../../types/wx'
import {
  buildDatePickerDayCells,
  buildDatePickerMonthCells,
  buildDatePickerPanelTitle,
  buildDatePickerYearCells,
  buildMaskStyle,
  buildPopperStyle,
  getDatePickerClasses,
  getDatePickerDisplayText,
  getDatePickerPlaceholder,
  getDatePickerTriggerAriaAttrs,
  getInitialPopperStyle,
  getInitialViewMode,
  LH_DATE_PICKER_DEFAULTS,
  LH_DATE_PICKER_WEEKDAYS,
} from './logic'
import type {
  LhDatePickerPanelState,
  LhDatePickerProps,
  LhDatePickerViewMode,
} from './logic'
import { normalizePropsKeys } from '../../utils/props'
import { getWindowViewport, measurePageRect, measureRect } from '../../utils/measure'
import { nextLhZIndex } from '../../utils/overlay'
import { getLhText, onLhLocaleChange } from '../../utils/locale'
import { computePosition } from '@lh-ui/share/lib/core/shared/popper'

interface LhDatePickerInstance extends WxComponentInstance {
  triggerId: string
  panelId: string
  localeUnsubscribe: (() => void) | undefined
  buildViewState(): void
  buildTexts(): void
  refreshPanel(): void
  openPanel(): void
  closePanel(): void
  positionPanel(): Promise<void>
  panelState(): LhDatePickerPanelState
}

/** 实例唯一 id 序号 */
let datePickerSeq = 0

export function createLhDatePickerOptions(): WxComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      'model-value': { type: null, value: LH_DATE_PICKER_DEFAULTS.modelValue },
      mode: { type: String, value: LH_DATE_PICKER_DEFAULTS.mode },
      size: { type: String, value: LH_DATE_PICKER_DEFAULTS.size },
      disabled: { type: Boolean, value: LH_DATE_PICKER_DEFAULTS.disabled },
      clearable: { type: Boolean, value: LH_DATE_PICKER_DEFAULTS.clearable },
      placeholder: { type: String, value: LH_DATE_PICKER_DEFAULTS.placeholder },
      format: { type: String, value: LH_DATE_PICKER_DEFAULTS.format },
      readonly: { type: Boolean, value: LH_DATE_PICKER_DEFAULTS.readonly },
      'range-separator': { type: String, value: LH_DATE_PICKER_DEFAULTS.rangeSeparator },
    },

    data: {
      classes: [] as string[],
      displayText: '',
      displayPlaceholder: '',
      showClear: false,
      innerVisible: false,
      viewMode: 'date' as LhDatePickerViewMode,
      currentYear: 0,
      currentMonth: 0,
      tempSelection: null as Date | null,
      weekdays: LH_DATE_PICKER_WEEKDAYS,
      dayCells: [] as Array<{ day: number; classes: string }>,
      ariaExpanded: false,
      ariaHaspopup: 'dialog',
      ariaControls: '',
      monthCells: [] as Array<{ month: number; classes: string }>,
      yearCells: [] as Array<{ year: number; classes: string }>,
      panelTitle: '',
      showFooter: true,
      texts: {
        today: '今天',
        confirm: '确定',
      },
      popperStyle: getInitialPopperStyle(),
      maskStyle: '',
      portalZIndex: 0,
    },

    observers: {
      'model-value, mode, size, disabled, clearable, placeholder, format, readonly, range-separator':
        function (this: LhDatePickerInstance) {
          this.buildViewState()
          if (this.data.innerVisible) this.refreshPanel()
        },
    },

    lifetimes: {
      attached(this: LhDatePickerInstance) {
        datePickerSeq += 1
        const seq = datePickerSeq
        this.triggerId = `lh-date-picker-trigger-${seq}`
        this.panelId = `lh-date-picker-panel-${seq}`
        this.buildTexts()
        // locale 变更 → 文案重算（订阅一次，detached 退订）
        this.localeUnsubscribe = onLhLocaleChange(() => this.buildTexts())
        this.buildViewState()
      },
      detached(this: LhDatePickerInstance) {
        this.localeUnsubscribe?.()
        this.localeUnsubscribe = undefined
      },
    },

    methods: {
      /** 文案重算（share 语言包真源） */
      buildTexts(this: LhDatePickerInstance) {
        this.setData({
          texts: {
            today: getLhText('datepicker.today', '今天'),
            confirm: getLhText('datepicker.confirm', '确定'),
          },
        })
      },
      buildViewState(this: LhDatePickerInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhDatePickerProps
        const value = props.modelValue
        const hasValue = value !== null && value !== undefined
        // 底部「今天 / 确定」仅日期 / 日期时间模式：月份 / 年份模式点击即选中
        const showFooter = props.mode === 'date' || props.mode === 'datetime'
        this.setData({
          classes: getDatePickerClasses(props, Boolean(this.data.innerVisible)),
          displayText: getDatePickerDisplayText(props),
          displayPlaceholder: getDatePickerPlaceholder(props),
          showClear: props.clearable && !props.disabled && !props.readonly && hasValue,
          showFooter,
        })
      },
      panelState(this: LhDatePickerInstance): LhDatePickerPanelState {
        return {
          currentYear: Number(this.data.currentYear),
          currentMonth: Number(this.data.currentMonth),
          viewMode: this.data.viewMode as LhDatePickerViewMode,
          tempSelection: (this.data.tempSelection as Date | null) ?? null,
          today: new Date(),
        }
      },
      refreshPanel(this: LhDatePickerInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhDatePickerProps
        const state = this.panelState()
        this.setData({
          dayCells: buildDatePickerDayCells(props, state),
          monthCells: buildDatePickerMonthCells(props, state),
          yearCells: buildDatePickerYearCells(props, state),
          panelTitle: buildDatePickerPanelTitle(state),
        })
      },
      onTriggerTap(this: LhDatePickerInstance) {
        if (this.data.innerVisible) this.closePanel()
        else this.openPanel()
      },
      openPanel(this: LhDatePickerInstance) {
        if (this.data.innerVisible) return
        const props = normalizePropsKeys(this.properties) as unknown as LhDatePickerProps
        if (props.disabled || props.readonly) return
        const value = props.modelValue
        const anchor = value instanceof Date ? value : new Date()
        const zIndex = nextLhZIndex()
        const aria = getDatePickerTriggerAriaAttrs(true, this.panelId)
        this.setData(
          {
            innerVisible: true,
            currentYear: anchor.getFullYear(),
            currentMonth: anchor.getMonth(),
            tempSelection: value instanceof Date ? value : null,
            viewMode: getInitialViewMode(props.mode),
            popperStyle: getInitialPopperStyle(),
            maskStyle: buildMaskStyle(zIndex),
            portalZIndex: zIndex + 1,
            ariaExpanded: aria.expanded,
            ariaHaspopup: aria.haspopup,
            ariaControls: aria.controls,
          },
          () => {
            this.refreshPanel()
            this.buildViewState()
            void this.positionPanel()
          },
        )
      },
      closePanel(this: LhDatePickerInstance) {
        if (!this.data.innerVisible) return
        const aria = getDatePickerTriggerAriaAttrs(false)
        this.setData({
          innerVisible: false,
          popperStyle: getInitialPopperStyle(),
          ariaExpanded: aria.expanded,
          ariaHaspopup: aria.haspopup,
          ariaControls: aria.controls,
        })
      },
      async positionPanel(this: LhDatePickerInstance) {
        const [trigger, panel] = await Promise.all([
          measureRect(this, `#${this.triggerId}`),
          measurePageRect(`#${this.panelId}`),
        ])
        if (!trigger || !panel) {
          console.error('[lh-date-picker] 面板度量失败，保持隐藏')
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
      onMaskTap(this: LhDatePickerInstance) {
        this.closePanel()
      },
      noop() {},
      onPrevUnit(this: LhDatePickerInstance) {
        const viewMode = this.data.viewMode as LhDatePickerViewMode
        let year = Number(this.data.currentYear)
        let month = Number(this.data.currentMonth)
        if (viewMode === 'year') year -= 12
        else if (viewMode === 'month') year -= 1
        else {
          month -= 1
          if (month < 0) {
            month = 11
            year -= 1
          }
        }
        this.setData({ currentYear: year, currentMonth: month }, () => this.refreshPanel())
      },
      onNextUnit(this: LhDatePickerInstance) {
        const viewMode = this.data.viewMode as LhDatePickerViewMode
        let year = Number(this.data.currentYear)
        let month = Number(this.data.currentMonth)
        if (viewMode === 'year') year += 12
        else if (viewMode === 'month') year += 1
        else {
          month += 1
          if (month > 11) {
            month = 0
            year += 1
          }
        }
        this.setData({ currentYear: year, currentMonth: month }, () => this.refreshPanel())
      },
      /** 逐级下钻：日期 → 月份 → 年份；年份视图点标题回月份 */
      onTitleTap(this: LhDatePickerInstance) {
        const next =
          this.data.viewMode === 'date'
            ? 'month'
            : this.data.viewMode === 'month'
              ? 'year'
              : 'month'
        this.setData({ viewMode: next as LhDatePickerViewMode }, () => this.refreshPanel())
      },
      onDayTap(
        this: LhDatePickerInstance,
        event: {
          currentTarget?: {
            dataset?: { year?: number; month?: number; day?: number; current?: string }
          }
        },
      ) {
        const { year, month, day, current } = event.currentTarget?.dataset ?? {}
        if (typeof year !== 'number' || typeof month !== 'number' || typeof day !== 'number') {
          return
        }
        const date = new Date(year, month, day)
        this.setData({ tempSelection: date }, () => {
          this.refreshPanel()
          // 点击相邻月份的填充格时，面板跟随跳到该月
          if (current !== '1') {
            this.setData({ currentYear: year, currentMonth: month }, () => this.refreshPanel())
          }
        })
      },
      onMonthTap(
        this: LhDatePickerInstance,
        event: { currentTarget?: { dataset?: { month?: number } } },
      ) {
        const props = normalizePropsKeys(this.properties) as unknown as LhDatePickerProps
        const { month } = event.currentTarget?.dataset ?? {}
        if (typeof month !== 'number') return
        // 月份模式：点击即选中并关闭；其余模式仅切到该月日历
        if (props.mode === 'month') {
          const value = new Date(Number(this.data.currentYear), month, 1)
          this.setData({ tempSelection: value })
          this.triggerEvent('update:model-value', { value })
          this.triggerEvent('change', { value })
          this.closePanel()
          this.buildViewState()
          return
        }
        this.setData({ currentMonth: month, viewMode: 'date' }, () => this.refreshPanel())
      },
      onYearTap(
        this: LhDatePickerInstance,
        event: { currentTarget?: { dataset?: { year?: number } } },
      ) {
        const props = normalizePropsKeys(this.properties) as unknown as LhDatePickerProps
        const { year } = event.currentTarget?.dataset ?? {}
        if (typeof year !== 'number') return
        // 年份模式：点击即选中并关闭；其余模式仅切到该年的月份网格
        if (props.mode === 'year') {
          const value = new Date(year, 0, 1)
          this.setData({ tempSelection: value })
          this.triggerEvent('update:model-value', { value })
          this.triggerEvent('change', { value })
          this.closePanel()
          this.buildViewState()
          return
        }
        this.setData({ currentYear: year, viewMode: 'month' }, () => this.refreshPanel())
      },
      onTodayTap(this: LhDatePickerInstance) {
        const now = new Date()
        this.setData(
          {
            tempSelection: now,
            currentYear: now.getFullYear(),
            currentMonth: now.getMonth(),
            viewMode: 'date',
          },
          () => this.refreshPanel(),
        )
      },
      onConfirmTap(this: LhDatePickerInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhDatePickerProps
        // datetime / range 仅类型预留（家族台账 P-08）：外部已传入区间值（数组）
        // 时不得用单个 Date 覆盖，直接关闭
        if (Array.isArray(props.modelValue)) {
          this.closePanel()
          return
        }
        const value = (this.data.tempSelection as Date | null) ?? null
        this.triggerEvent('update:model-value', { value })
        this.triggerEvent('change', { value })
        this.closePanel()
        this.buildViewState()
      },
      onClearTap(this: LhDatePickerInstance) {
        this.triggerEvent('update:model-value', { value: null })
        this.triggerEvent('change', { value: null })
        this.setData({ tempSelection: null })
        this.buildViewState()
      },
    },
  }
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhDatePickerOptions())
}
