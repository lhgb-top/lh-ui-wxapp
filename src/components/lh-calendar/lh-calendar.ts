/**
 * lh-calendar —— 日历
 *
 * 纯 view 7 列网格（share generateCalendarDays 真源），月份翻页
 * shiftCalendarMonth；单选 / range（两次点击）/ multiple 选择模式；
 * input 模式为触发框 + 内联面板收起。
 *
 * 【aria】input 模式触发框落 role=combobox + aria-expanded +
 * aria-haspopup=grid；日期格落 aria-current="date"（选中） /
 * aria-disabled（禁用，share getCalendarCellAria 真源展平）；翻页按钮
 * 落 role=button + aria-label（share locales 真源）。
 */
import type { WxComponentOptions, WxComponentInstance } from '../../types/wx'
import {
  buildCalendarPanels,
  computeSelection,
  getCalendarClasses,
  getCalendarNextMonthLabel,
  getCalendarPlaceholder,
  getCalendarPrevMonthLabel,
  getSelectionText,
  LH_CALENDAR_DEFAULTS,
  LH_CALENDAR_WEEKDAYS,
  normalizeCalendarDate,
} from './logic'
import type { LhCalendarProps } from './logic'
import { normalizePropsKeys } from '../../utils/props'

interface LhCalendarInstance extends WxComponentInstance {
  buildViewState(): void
}

export function createLhCalendarOptions(): WxComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      'model-value': { type: null, value: LH_CALENDAR_DEFAULTS.modelValue },
      selection: { type: String, value: LH_CALENDAR_DEFAULTS.selection },
      range: { type: Array, value: LH_CALENDAR_DEFAULTS.range },
      mode: { type: String, value: LH_CALENDAR_DEFAULTS.mode },
      panels: { type: Number, value: LH_CALENDAR_DEFAULTS.panels },
      placeholder: { type: String, value: LH_CALENDAR_DEFAULTS.placeholder },
      'close-on-select': { type: Boolean, value: LH_CALENDAR_DEFAULTS.closeOnSelect },
    },

    data: {
      classes: [] as string[],
      weekdays: LH_CALENDAR_WEEKDAYS,
      panels: [] as Array<{ key: string; title: string; rows: unknown[] }>,
      selectionText: '',
      displayPlaceholder: '',
      panelOpen: false,
      isInputMode: false,
      initialized: false,
      cursorYear: 0,
      cursorMonth: 0,
      firstPick: null as Date | null,
      // 翻页按钮可达名称（share locales 真源）
      prevMonthLabel: '',
      nextMonthLabel: '',
    },

    observers: {
      'model-value, selection, range, mode, panels, placeholder, close-on-select': function (
        this: LhCalendarInstance,
      ) {
        this.buildViewState()
      },
    },

    lifetimes: {
      attached(this: LhCalendarInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhCalendarProps
        // 打开时锚定到选中值（无值 / 值无法识别则今天）；受控值容错解析
        // （wxml 绑定会序列化 Date：时间戳 / 'yyyy-MM-dd' 字符串）
        const value = props.modelValue
        const raw = Array.isArray(value) ? (value[0] ?? null) : value
        const anchor = normalizeCalendarDate(raw) ?? new Date()
        this.setData({
          initialized: true,
          cursorYear: anchor.getFullYear(),
          cursorMonth: anchor.getMonth(),
        })
        this.buildViewState()
      },
    },

    methods: {
      buildViewState(this: LhCalendarInstance) {
        // attached 之前的 observer 触发直接丢弃（cursor 尚未锚定，会渲染
        // 「公元 0 年」面板——与 table / tree 同口径守卫）
        if (!this.data.initialized) return
        const props = normalizePropsKeys(this.properties) as unknown as LhCalendarProps
        const today = new Date()
        const panels = buildCalendarPanels(
          props,
          Number(this.data.cursorYear),
          Number(this.data.cursorMonth),
          today,
        )
        this.setData({
          classes: getCalendarClasses(props.mode),
          panels,
          selectionText: getSelectionText(props),
          displayPlaceholder: getCalendarPlaceholder(props),
          isInputMode: props.mode === 'input',
          prevMonthLabel: getCalendarPrevMonthLabel(),
          nextMonthLabel: getCalendarNextMonthLabel(),
        })
      },
      onPrevMonth(this: LhCalendarInstance) {
        const year = Number(this.data.cursorYear)
        const month = Number(this.data.cursorMonth)
        const total = year * 12 + month - 1
        this.setData(
          {
            cursorYear: Math.floor(total / 12),
            cursorMonth: ((total % 12) + 12) % 12,
          },
          () => this.buildViewState(),
        )
      },
      onNextMonth(this: LhCalendarInstance) {
        const year = Number(this.data.cursorYear)
        const month = Number(this.data.cursorMonth)
        const total = year * 12 + month + 1
        this.setData(
          {
            cursorYear: Math.floor(total / 12),
            cursorMonth: ((total % 12) + 12) % 12,
          },
          () => this.buildViewState(),
        )
      },
      /** input 模式触发框点击：展开 / 收起面板 */
      onInputTap(this: LhCalendarInstance) {
        this.setData({ panelOpen: !this.data.panelOpen })
      },
      /** 日期格点击（dataset 携带年月日） */
      onCellTap(
        this: LhCalendarInstance,
        event: {
          currentTarget?: {
            dataset?: { year?: number; month?: number; day?: number; disabled?: string }
          }
        },
      ) {
        const props = normalizePropsKeys(this.properties) as unknown as LhCalendarProps
        const { year, month, day, disabled } = event.currentTarget?.dataset ?? {}
        if (typeof year !== 'number' || typeof month !== 'number' || typeof day !== 'number') {
          return
        }
        if (disabled === '1') return
        const date = new Date(year, month, day)
        const result = computeSelection(
          props,
          date,
          (this.data.firstPick as Date | null) ?? null,
        )
        if (!result) return
        this.setData({ firstPick: result.firstPick })
        this.triggerEvent('update:model-value', { value: result.value })
        this.triggerEvent('change', { value: result.value })
        this.buildViewState()
        // input 模式单选 / range 完成后自动收起面板
        if (
          props.mode === 'input' &&
          props.closeOnSelect &&
          (props.selection === 'single' || (props.selection === 'range' && !result.firstPick))
        ) {
          this.setData({ panelOpen: false })
        }
      },
      noop() {},
    },
  }
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhCalendarOptions())
}
