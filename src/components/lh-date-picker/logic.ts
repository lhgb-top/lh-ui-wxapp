/**
 * lh-date-picker 组件逻辑胶水（引 share core 纯函数）
 *
 * 【契约】与 plus / uniapp 的 DatePicker props 对齐：modelValue / mode /
 * size / disabled / clearable / placeholder / format / readonly /
 * rangeSeparator。事件 update:model-value / change。share 的
 * generateCalendarDays / generateMonths / generateYears / formatDate /
 * getDatePickerClassNames 是真源。
 *
 * 【端内机制】面板为 view 自绘三视图（日期 7 列网格 ⇄ 月份 12 格 ⇄ 年份
 * 12 格，逐级下钻），root-portal + 两帧度量 + 页内透明遮罩（同 cascader /
 * select 口径）。两步提交（tempSelection → 确定）与 uniapp 一致。
 *
 * 【端内降级登记】
 * - datetime / range 与家族台账 P-08 一致仅类型预留，面板无时间列与区间 UI
 * - 键盘导航 / 方向键聚焦不接入（MP 无键盘事件）
 * - cellClassName / popperClass / themeVars / sx 不接入（端无对应机制）
 * - disabledDate 为函数无法跨properties 传递，禁用日期逻辑不接入
 *   （minDate / maxDate 同理；需要时由调用方在 change 里校验）
 * - 文案暂为固定中文（同 pagination 口径，locale 通路接入后回填）
 */
import {
  generateCalendarDays,
  generateMonths,
  generateYears,
  getDatePickerClassNames,
  getDatePickerTriggerAria,
} from '@lh-ui/share/lib/core/date-picker/logic'
// formatDate 由 date-picker barrel 再导出（lib 产物重导在 index.js 而非
// logic.js），直接引 shared/date 内核避免解析漂移
import { formatDate } from '@lh-ui/share/lib/core/shared/date'
import type {
  LhDatePickerDayData,
  LhDatePickerMonthData,
  LhDatePickerMode,
  LhDatePickerYearData,
} from '@lh-ui/share/lib/core/date-picker/types'
import type { LhComponentSize } from '@lh-ui/share/lib/core/shared/types'
import { styleToString } from '../../utils/props'

/** 面板视图：日期 ⇄ 月份 ⇄ 年份（点标题逐级下钻） */
export type LhDatePickerViewMode = 'date' | 'month' | 'year'

/** 日期格渲染数据（dataset 友好：避免跨 setData 序列化 Date） */
export interface LhDatePickerDayCell {
  day: number
  year: number
  month: number
  isCurrentMonth: boolean
  classes: string
}

/** date-picker 组件的属性 */
export interface LhDatePickerProps {
  /** 绑定值（Date / 区间二元组 / null；datetime/range 仅类型预留） */
  modelValue: Date | [Date, Date] | null
  /** 选择模式 */
  mode: LhDatePickerMode
  /** 尺寸 */
  size: LhComponentSize | ''
  /** 禁用 */
  disabled: boolean
  /** 可清空 */
  clearable: boolean
  /** 占位符 */
  placeholder: string
  /** 显示格式（定宽 token yyyy / MM / dd …） */
  format: string
  /** 只读 */
  readonly: boolean
  /** 区间分隔符 */
  rangeSeparator: string
}

/** 默认值与 plus / uniapp 的 withDefaults 一致 */
export const LH_DATE_PICKER_DEFAULTS: LhDatePickerProps = {
  modelValue: null,
  mode: 'date',
  size: '',
  disabled: false,
  clearable: true,
  placeholder: '',
  format: 'yyyy-MM-dd',
  readonly: false,
  rangeSeparator: '至',
}

/** 表头星期文案（固定中文，locale 通路接入后回填） */
export const LH_DATE_PICKER_WEEKDAYS = ['日', '一', '二', '三', '四', '五', '六']

/** 触发器 class 列表（share getDatePickerClassNames 真源） */
export function getDatePickerClasses(
  props: LhDatePickerProps,
  innerVisible: boolean,
): string[] {
  return getDatePickerClassNames({
    size: props.size,
    disabled: props.disabled,
    visible: innerVisible,
  })
}

/** 单值展示文案（月份 / 年份模式不走 format） */
function formatDisplay(date: Date, props: LhDatePickerProps): string {
  if (props.mode === 'month') return `${date.getFullYear()}年 ${date.getMonth() + 1}月`
  if (props.mode === 'year') return `${date.getFullYear()}年`
  return formatDate(date, props.format)
}

/** 触发器回显：区间两端拼接 rangeSeparator，单值走 formatDisplay */
export function getDatePickerDisplayText(props: LhDatePickerProps): string {
  const value = props.modelValue
  if (!value) return ''
  if (Array.isArray(value)) {
    const [start, end] = value as [Date, Date]
    return `${formatDisplay(start, props)} ${props.rangeSeparator} ${formatDisplay(end, props)}`
  }
  return formatDisplay(value as Date, props)
}

/** 占位文案（未传时按 format 生成 yyyy年MM月dd日） */
export function getDatePickerPlaceholder(props: LhDatePickerProps): string {
  if (props.placeholder) return props.placeholder
  return props.format
    .replace('yyyy', '年')
    .replace('MM', '月')
    .replace('dd', '日')
}

/** 日期格 class 列表 */
function buildDayClasses(day: LhDatePickerDayData): string[] {
  const classes = ['lh-date-picker-panel__day']
  if (!day.isCurrentMonth) classes.push('lh-date-picker-panel--other')
  if (day.isToday) classes.push('lh-date-picker-panel--today')
  if (day.isSelected) classes.push('lh-date-picker-panel--selected')
  return classes
}

/** 面板视图数据（纯函数面板游标 + 暂存选中） */
export interface LhDatePickerPanelState {
  currentYear: number
  currentMonth: number
  viewMode: LhDatePickerViewMode
  tempSelection: Date | null
  today: Date
}

/** 日期网格（share generateCalendarDays 真源 + class 预计算） */
export function buildDatePickerDayCells(
  props: LhDatePickerProps,
  state: LhDatePickerPanelState,
): LhDatePickerDayCell[] {
  const days = generateCalendarDays(
    state.currentYear,
    state.currentMonth,
    state.tempSelection,
    null,
    null,
    state.today,
    0,
  )
  return days.map((day) => ({
    day: day.day,
    year: day.year,
    month: day.month,
    isCurrentMonth: day.isCurrentMonth,
    classes: buildDayClasses(day).join(' '),
  }))
}

/** 月份网格 */
export function buildDatePickerMonthCells(
  props: LhDatePickerProps,
  state: LhDatePickerPanelState,
): Array<{ month: number; classes: string }> {
  const selected = props.mode === 'month' ? state.tempSelection : null
  const cells = generateMonths(state.currentYear, selected)
  return cells.map((cell: LhDatePickerMonthData) => ({
    month: cell.month,
    classes: [
      'lh-date-picker-panel__month-cell',
      cell.isSelected ? 'lh-date-picker-panel--selected' : '',
    ]
      .filter(Boolean)
      .join(' '),
  }))
}

/** 年份网格（12 年一个十年段，share generateYears 固定产出 12 项） */
export function buildDatePickerYearCells(
  props: LhDatePickerProps,
  state: LhDatePickerPanelState,
): Array<{ year: number; classes: string }> {
  const selected = props.mode === 'year' ? state.tempSelection : null
  const decadeStart = Math.floor(state.currentYear / 12) * 12
  const cells = generateYears(decadeStart, selected)
  return cells.map((cell: LhDatePickerYearData) => ({
    year: cell.year,
    classes: [
      'lh-date-picker-panel__year-cell',
      cell.isSelected ? 'lh-date-picker-panel--selected' : '',
    ]
      .filter(Boolean)
      .join(' '),
  }))
}

/** 面板标题：日期视图「2026年 11月」/ 月份「2026年」/ 年份「2020 - 2031」 */
export function buildDatePickerPanelTitle(state: LhDatePickerPanelState): string {
  if (state.viewMode === 'date') return `${state.currentYear}年 ${state.currentMonth + 1}月`
  if (state.viewMode === 'month') return `${state.currentYear}年`
  const decadeStart = Math.floor(state.currentYear / 12) * 12
  return `${decadeStart} - ${decadeStart + 11}`
}

/** 打开面板时的初始视图（月份 / 年份模式直接落对应网格） */
export function getInitialViewMode(mode: LhDatePickerMode): LhDatePickerViewMode {
  if (mode === 'month') return 'month'
  if (mode === 'year') return 'year'
  return 'date'
}

/** 弹层初始 style */
export function getInitialPopperStyle(): string {
  return styleToString({
    position: 'fixed',
    top: '0',
    left: '0',
    visibility: 'hidden',
    'pointer-events': 'auto',
  })
}

/** 弹层最终 style */
export function buildPopperStyle(top: number, left: number, zIndex: number): string {
  return styleToString({
    position: 'fixed',
    top: `${Math.round(top)}px`,
    left: `${Math.round(left)}px`,
    visibility: 'visible',
    'pointer-events': 'auto',
    'z-index': String(zIndex),
  })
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
 * 触发器的 aria 属性包（share getDatePickerTriggerAria 真源展平）
 *
 * aria-expanded + aria-haspopup="dialog" + aria-controls（指向面板 id，
 * 未渲染时空串不引用；面板容器另挂 aria-role="dialog"，固定值直绑）。
 */
export interface LhDatePickerTriggerAria {
  expanded: boolean
  haspopup: string
  controls: string
}

export function getDatePickerTriggerAriaAttrs(
  visible: boolean,
  panelId?: string,
): LhDatePickerTriggerAria {
  const aria = getDatePickerTriggerAria(visible, panelId)
  return {
    expanded: aria['aria-expanded'] === true,
    haspopup: typeof aria['aria-haspopup'] === 'string' ? String(aria['aria-haspopup']) : '',
    controls: typeof aria['aria-controls'] === 'string' ? String(aria['aria-controls']) : '',
  }
}
