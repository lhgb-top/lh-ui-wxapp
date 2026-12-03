/**
 * lh-calendar 组件逻辑胶水（引 share core 纯函数）
 *
 * 【契约】与 plus / uniapp 的 Calendar props 对齐：model-value /
 * selection / range / mode / panels / placeholder / close-on-select。
 * 事件 update:model-value / change。share 的 generateCalendarDays /
 * shiftCalendarMonth / isCalendarDateDisabled / clampDateToRange /
 * isCalendarSelected / normalizeCalendarSpan / isCalendarInSpan /
 * toggleCalendarDate / getCalendarClassNames 是真源。
 *
 * 【端内机制】纯 view 7 列网格（share generateCalendarDays 产出 42 格，
 * 按周分行）；月份翻页 shiftCalendarMonth；input 模式为触发框 + 内联面板
 * 收起（不走 root-portal：日历面板常驻文档流即可，与 uniapp MP 分支一致）。
 *
 * 【端内降级登记】
 * - header / cell 具名插槽不接入（MP 无作用域插槽）
 * - 键盘导航不接入（MP 无键盘事件）；aria-activedescendant 不落图，
 *   日期格仅落 aria-current / aria-disabled（share getCalendarCellAria
 *   真源展平），翻页按钮落 role=button + aria-label
 */
import {
  clampDateToRange,
  getCalendarCellAria,
  getCalendarClassNames,
  isCalendarDateDisabled,
  isCalendarInSpan,
  isCalendarSelected,
  normalizeCalendarSpan,
  shiftCalendarMonth,
  toggleCalendarDate,
} from '@lh-ui/share/lib/core/calendar/logic'
// generateCalendarDays 由 date-picker barrel 再导出（lib 产物重导在 index.js
// 而非 logic.js，同 lh-date-picker 的 formatDate 口径），直接引源模块
import { generateCalendarDays } from '@lh-ui/share/lib/core/date-picker'
import type { LhCalendarRange, LhCalendarSelection } from '@lh-ui/share/lib/core/calendar/types'
import { getLhText } from '../../utils/locale'

/** 日期格渲染数据（dataset 友好：避免跨 setData 序列化 Date） */
export interface LhCalendarDayCell {
  day: number
  year: number
  month: number
  isCurrentMonth: boolean
  isToday: boolean
  selected: boolean
  inRange: boolean
  disabled: boolean
  classes: string
  /** 选中日落 aria-current="date"，否则空串（WXML 无法条件渲染属性） */
  ariaCurrent: string
  /** 禁用日落 aria-disabled */
  ariaDisabled: boolean
}

/** 日历面板渲染数据 */
export interface LhCalendarPanelView {
  key: string
  title: string
  rows: LhCalendarDayCell[][]
}

/** calendar 组件的属性 */
export interface LhCalendarProps {
  /**
   * 当前选中（单选 Date / range 与 multiple 为 Date[]）。
   * wxml 数据绑定会序列化 Date：时间戳（number）/ 'yyyy-MM-dd' 字符串，
   * 统一经 normalizeCalendarDate 容错解析，无法识别视为未选（见端内降级）。
   */
  modelValue: Date | number | string | Array<Date | number | string> | null
  /** 选择模式 */
  selection: LhCalendarSelection
  /** 可选日期范围约束 */
  range: LhCalendarRange | null
  /** 展示形态：panel 常驻 / input 点击展开 */
  mode: 'panel' | 'input'
  /** 同时展示的月面板数 */
  panels: number
  /** input 模式的占位文本 */
  placeholder: string
  /** input 模式选中后是否自动收起面板 */
  closeOnSelect: boolean
}

/** 默认值与 plus / uniapp 的 withDefaults 一致 */
export const LH_CALENDAR_DEFAULTS: LhCalendarProps = {
  modelValue: null,
  selection: 'single',
  range: null,
  mode: 'panel',
  panels: 1,
  placeholder: '',
  closeOnSelect: true,
}

/** 表头星期文案（固定中文，同 date-picker 口径） */
export const LH_CALENDAR_WEEKDAYS = ['日', '一', '二', '三', '四', '五', '六']

/** 容器 class 列表（share getCalendarClassNames 真源） */
export function getCalendarClasses(mode: 'panel' | 'input'): string[] {
  const classes = getCalendarClassNames()
  if (mode === 'input') classes.push('lh-calendar--input')
  return classes
}

/** 面板标题：`2026年 11月` */
export function getPanelTitle(year: number, month: number): string {
  return year + '年 ' + (month + 1) + '月'
}

/**
 * 受控值容错解析：wxml 数据绑定会把 Date 序列化（时间戳 / 'yyyy-MM-dd'
 * 字符串等），统一归一为 Date；无法识别返回 null（调用方回退今天）。
 * 仅接受 'yyyy-MM-dd'（可带 'HH:mm'）形态——Date.parse 的非格式化
 * 解析跨端不可靠。Invalid Date 判否，避免静默渲染错误面板。
 */
export function normalizeCalendarDate(
  value: Date | number | string | null | undefined,
): Date | null {
  if (value instanceof Date) return Number.isNaN(value.getTime()) ? null : value
  if (typeof value === 'number' && Number.isFinite(value)) return new Date(value)
  if (typeof value === 'string' && value.trim().length > 0) {
    const matched = value
      .trim()
      .match(/^(\d{4})-(\d{1,2})-(\d{1,2})(?:[ T](\d{1,2}):(\d{1,2}))?/)
    if (!matched) return null
    const year = Number(matched[1])
    const month = Number(matched[2]) - 1
    const day = Number(matched[3])
    const hour = matched[4] ? Number(matched[4]) : 0
    const minute = matched[5] ? Number(matched[5]) : 0
    const date = new Date(year, month, day, hour, minute)
    return Number.isNaN(date.getTime()) ? null : date
  }
  return null
}

/** 单选值归一为数组形态（range/multiple 直接是数组），元素经容错解析 */
function asDates(
  value: Date | number | string | Array<Date | number | string> | null,
): Date[] {
  if (!value) return []
  const list = Array.isArray(value) ? value : [value]
  return list
    .map((item) => normalizeCalendarDate(item))
    .filter((date): date is Date => date !== null)
}

/**
 * 选中判定（share isCalendarSelected 真源，range 取两端命中）。
 */
function isCellSelected(
  date: Date,
  selection: LhCalendarSelection,
  value: Date[],
): boolean {
  if (selection === 'single') return isCalendarSelected(date, value[0] ?? null)
  return value.some((d) => isCalendarSelected(date, d))
}

/**
 * 日期格的 aria 属性包（share getCalendarCellAria 真源展平）
 *
 * 选中日落 aria-current="date"（share 真源输出），禁用日落
 * aria-disabled（复用 share isCalendarDateDisabled 判定）。selected 入参
 * 为各选择模式收敛后的选中布尔（isCellSelected 口径），single 模式下
 * 与 share 真源输出一致。
 */
export interface LhCalendarCellAria {
  current: string
  disabled: boolean
}

export function getCalendarCellAriaAttrs(options: {
  date: Date
  selected: boolean
  range?: LhCalendarRange | null
}): LhCalendarCellAria {
  const aria = getCalendarCellAria({
    date: options.date,
    selected: null,
    range: options.range ?? undefined,
  })
  return {
    current: options.selected ? 'date' : String(aria['aria-current'] ?? ''),
    disabled: aria['aria-disabled'] === true,
  }
}

/** 翻页按钮可达名称（share locales ariaLabels.previousMonth 真源） */
export function getCalendarPrevMonthLabel(): string {
  return getLhText('ariaLabels.previousMonth', '上一月')
}

/** 翻页按钮可达名称（share locales ariaLabels.nextMonth 真源） */
export function getCalendarNextMonthLabel(): string {
  return getLhText('ariaLabels.nextMonth', '下一月')
}

/**
 * 面板网格（share generateCalendarDays 真源，42 格按周分行）。
 */
export function buildCalendarPanels(
  props: LhCalendarProps,
  cursorYear: number,
  cursorMonth: number,
  today: Date,
): LhCalendarPanelView[] {
  const value = asDates(props.modelValue)
  const rangeStart = props.selection === 'range' ? value[0] ?? null : null
  const rangeEnd = props.selection === 'range' ? value[1] ?? null : null
  const panels: LhCalendarPanelView[] = []

  for (let panelIndex = 0; panelIndex < props.panels; panelIndex += 1) {
    const { year, month } = shiftCalendarMonth(cursorYear, cursorMonth, panelIndex)
    const days = generateCalendarDays(year, month, null, null, null, today, 0)
    const cells = days.map((day) => {
      const selected = isCellSelected(day.date, props.selection, value)
      const inRange =
        props.selection === 'range'
          ? isCalendarInSpan(day.date, rangeStart, rangeEnd)
          : false
      const aria = getCalendarCellAriaAttrs({
        date: day.date,
        selected,
        range: props.range ?? undefined,
      })
      const disabled = aria.disabled
      const classes = [
        'lh-calendar__cell',
        !day.isCurrentMonth ? 'lh-calendar__cell--outside' : '',
        day.isToday ? 'lh-calendar__cell--today' : '',
        selected ? 'lh-calendar__cell--selected' : '',
        inRange ? 'lh-calendar__cell--in-range' : '',
        disabled ? 'lh-calendar__cell--disabled' : '',
      ]
        .filter(Boolean)
        .join(' ')
      const cell: LhCalendarDayCell = {
        day: day.day,
        year: day.year,
        month: day.month,
        isCurrentMonth: day.isCurrentMonth,
        isToday: day.isToday,
        selected,
        inRange,
        disabled,
        classes,
        ariaCurrent: aria.current,
        ariaDisabled: aria.disabled,
      }
      return cell
    })
    // 42 格按周分成 6 行
    const rows: LhCalendarDayCell[][] = []
    for (let i = 0; i < cells.length; i += 7) {
      rows.push(cells.slice(i, i + 7))
    }
    panels.push({
      key: year + '-' + month,
      title: getPanelTitle(year, month),
      rows,
    })
  }
  return panels
}

/**
 * 点击日期格的选中计算（各选择模式）。
 *
 * - single：直接选中
 * - range：两次点击确定起止（首点为起点；第二次点击归一区间；
 *   再点重置）——区间语义走 share normalizeCalendarSpan / isCalendarInSpan
 * - multiple：toggle 维护（share toggleCalendarDate 真源）
 *
 * 返回 null 表示该次点击不产生新值（禁用日）。
 */
export function computeSelection(
  props: LhCalendarProps,
  date: Date,
  firstPick: Date | null,
): { value: Date | Date[] | null; firstPick: Date | null } | null {
  if (isCalendarDateDisabled(date, props.range ?? undefined)) return null
  const value = asDates(props.modelValue)

  if (props.selection === 'single') {
    return { value: clampDateToRange(date, props.range ?? undefined), firstPick: null }
  }
  if (props.selection === 'range') {
    if (!firstPick) {
      return { value: [date], firstPick: date }
    }
    const [start, end] = normalizeCalendarSpan(firstPick, date)
    return { value: [start, end], firstPick: null }
  }
  // multiple
  return { value: toggleCalendarDate(value, date), firstPick: null }
}

/** 选中态展示文案（input 模式触发框回显） */
export function getSelectionText(
  props: LhCalendarProps,
): string {
  const value = asDates(props.modelValue)
  if (value.length === 0) return ''
  const formatDate = (date: Date) => {
    const y = date.getFullYear()
    const m = String(date.getMonth() + 1).padStart(2, '0')
    const d = String(date.getDate()).padStart(2, '0')
    return y + '-' + m + '-' + d
  }
  if (props.selection === 'range' && value.length === 2) {
    return formatDate(value[0]) + ' 至 ' + formatDate(value[1])
  }
  return value.map(formatDate).join('、')
}

/** 占位文案 */
export function getCalendarPlaceholder(props: LhCalendarProps): string {
  return props.placeholder || '选择日期'
}
