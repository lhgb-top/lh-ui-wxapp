/**
 * lh-time-picker 组件逻辑胶水（引 share core 纯函数）
 *
 * 【契约】与 plus / uniapp 的 TimePicker props 对齐：modelValue / size /
 * disabled / clearable / placeholder / format / readonly / start / end /
 * step-hour / step-minute / step-second。事件 update:model-value / change。
 * share 的 generateTimeColumn / formatTime / extractTime / createDateTime /
 * isValidTime / getHourRange / filterTimeColumnByRange / clampTimeValue /
 * getTimePickerClassNames 是真源。
 *
 * 【端内机制】面板列由 scroll-view 承载（MP view 无可靠溢出滚动，同 uniapp
 * 口径），scroll-into-view 锚点定位到当前选中项；点击列项直接落位（面板不
 * 关，确认走底部「此刻 / 确定」，与 plus 同款两步提交）；root-portal + 两帧
 * 度量 + 页内透明遮罩（同 cascader / date-picker 口径）。
 *
 * 【端内降级登记】
 * - 键盘导航 / arrowControl 箭头步进不接入（MP 无键盘事件；滚轮步进交给
 *   scroll-view 原生滚动）
 * - disabledHours / disabledMinutes / disabledSeconds 为函数无法跨 properties
 *   传递，不接入（start/end 小时范围仍生效）
 * - 文案暂为固定中文（同 pagination / date-picker 口径，locale 通路接入后回填）
 */
import {
  clampTimeValue,
  createDateTime,
  extractTime,
  filterTimeColumnByRange,
  formatTime,
  generateTimeColumn,
  getHourRange,
  getTimePickerClassNames,
  getTimePickerColumnAria,
  getTimePickerTriggerAria,
  isValidTime,
} from '@lh-ui/share/lib/core/time-picker/logic'
import type { LhTimePickerMode } from '@lh-ui/share/lib/core/time-picker/types'
import type { LhComponentSize } from '@lh-ui/share/lib/core/shared/types'
import { styleToString } from '../../utils/props'

/** 列类型 */
export type LhTimeColumnType = 'hour' | 'minute' | 'second'

/** 列渲染项 */
export interface LhTimeColumnCell {
  value: number
  text: string
  classes: string
}

/** time-picker 组件的属性 */
export interface LhTimePickerProps {
  /** 绑定值（Date 对象；null 表示未选择） */
  modelValue: Date | null
  /** 尺寸 */
  size: LhComponentSize | ''
  /** 禁用 */
  disabled: boolean
  /** 可清除 */
  clearable: boolean
  /** 占位符 */
  placeholder: string
  /** 时间格式（含 ss 才显示秒列） */
  format: string
  /** 只读 */
  readonly: boolean
  /** 开始小时（与 0~23 求交集） */
  start: number
  /** 结束小时 */
  end: number
  /** 小时列步进 */
  stepHour: number
  /** 分钟列步进 */
  stepMinute: number
  /** 秒列步进 */
  stepSecond: number
}

/** 默认值与 plus / uniapp 的 withDefaults 一致 */
export const LH_TIME_PICKER_DEFAULTS: LhTimePickerProps = {
  modelValue: null,
  size: '',
  disabled: false,
  clearable: true,
  placeholder: '',
  format: 'HH:mm:ss',
  readonly: false,
  start: 0,
  end: 24,
  stepHour: 1,
  stepMinute: 1,
  stepSecond: 1,
}

/** 触发器 class 列表（share getTimePickerClassNames 真源） */
export function getTimePickerClasses(
  props: LhTimePickerProps,
  innerVisible: boolean,
): string[] {
  return getTimePickerClassNames({
    size: props.size,
    disabled: props.disabled,
    visible: innerVisible,
  })
}

/** 展示文案（share formatTime 真源） */
export function getTimePickerDisplayText(
  hour: number,
  minute: number,
  second: number,
  props: LhTimePickerProps,
): string {
  return formatTime(hour, minute, second, props.format)
}

/** 占位文案（未传时按 format 生成 时/分/秒） */
export function getTimePickerPlaceholder(props: LhTimePickerProps): string {
  if (props.placeholder) return props.placeholder
  return props.format
    .replace('HH', '时')
    .replace('mm', '分')
    .replace('ss', '秒')
}

/** 是否渲染秒列（format 含 ss 才显示，与 plus 同源） */
export function showSecondColumn(props: LhTimePickerProps): boolean {
  return props.format.includes('ss')
}

/** 小时列有效范围（start/end 与 0~23 求交集，share getHourRange 真源） */
export function getEffectiveHourRange(props: LhTimePickerProps) {
  return getHourRange(props.start, props.end)
}

/** 小时列（share generateTimeColumn + filterTimeColumnByRange 真源） */
export function buildHourColumn(
  props: LhTimePickerProps,
  hour: number,
): LhTimeColumnCell[] {
  const range = getHourRange(props.start, props.end)
  return filterTimeColumnByRange(
    generateTimeColumn('hour', props.stepHour),
    range.start,
    range.end,
  ).map((item) => ({
    value: item.value,
    text: item.text,
    classes: [
      'lh-time-picker-panel__column-item',
      item.value === hour ? 'lh-time-picker-panel__column-item--active' : '',
    ]
      .filter(Boolean)
      .join(' '),
  }))
}

/** 分钟列 */
export function buildMinuteColumn(
  props: LhTimePickerProps,
  minute: number,
): LhTimeColumnCell[] {
  return generateTimeColumn('minute', props.stepMinute).map((item) => ({
    value: item.value,
    text: item.text,
    classes: [
      'lh-time-picker-panel__column-item',
      item.value === minute ? 'lh-time-picker-panel__column-item--active' : '',
    ]
      .filter(Boolean)
      .join(' '),
  }))
}

/** 秒列 */
export function buildSecondColumn(
  props: LhTimePickerProps,
  second: number,
): LhTimeColumnCell[] {
  return generateTimeColumn('second', props.stepSecond).map((item) => ({
    value: item.value,
    text: item.text,
    classes: [
      'lh-time-picker-panel__column-item',
      item.value === second ? 'lh-time-picker-panel__column-item--active' : '',
    ]
      .filter(Boolean)
      .join(' '),
  }))
}

/** modelValue → 内部时分秒（超范围小时收敛回可选区间） */
export function extractInitialTime(
  props: LhTimePickerProps,
): { hour: number; minute: number; second: number } {
  const value = props.modelValue
  if (value instanceof Date && !isNaN(value.getTime())) {
    const time = extractTime(value)
    const range = getHourRange(props.start, props.end)
    return {
      hour: clampTimeValue(time.hours, range.start, range.end),
      minute: time.minutes,
      second: time.seconds,
    }
  }
  return { hour: 0, minute: 0, second: 0 }
}

/** 确认选中：校验合法性后拼成 Date（基日取 modelValue，缺省取今天） */
export function buildConfirmValue(
  props: LhTimePickerProps,
  hour: number,
  minute: number,
  second: number,
): Date | null {
  if (!isValidTime(hour, minute, second)) return null
  return createDateTime(props.modelValue, hour, minute, second)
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
 * 触发器的 aria 属性包（share getTimePickerTriggerAria 真源展平）
 *
 * aria-expanded + aria-haspopup="dialog" + aria-controls（指向面板 id，
 * 未渲染时空串不引用；面板容器另挂 aria-role="dialog"，固定值直绑，
 * 同 lh-date-picker 口径）。
 */
export interface LhTimePickerTriggerAria {
  expanded: boolean
  haspopup: string
  controls: string
}

export function getTimePickerTriggerAriaAttrs(
  visible: boolean,
  panelId?: string,
): LhTimePickerTriggerAria {
  const aria = getTimePickerTriggerAria(visible, panelId)
  return {
    expanded: aria['aria-expanded'] === true,
    haspopup: typeof aria['aria-haspopup'] === 'string' ? String(aria['aria-haspopup']) : '',
    controls: typeof aria['aria-controls'] === 'string' ? String(aria['aria-controls']) : '',
  }
}

/**
 * 时间列的 aria 属性包（share getTimePickerColumnAria 真源展平）
 *
 * 每列是一个 listbox，aria-label 标注「时 / 分 / 秒」（与列头可见文案
 * 同源，固定中文，同 logic 层既有口径）；WXML 无法展开属性包，按列
 * 展平为 role / label 两字段（同 lh-switch 登记）。
 */
export interface LhTimePickerColumnAria {
  role: string
  label: string
}

export function getTimePickerColumnAriaAttrs(label?: string): LhTimePickerColumnAria {
  const aria = getTimePickerColumnAria(label)
  return {
    role: typeof aria.role === 'string' ? String(aria.role) : 'listbox',
    label: typeof aria['aria-label'] === 'string' ? String(aria['aria-label']) : '',
  }
}

/**
 * 三列 aria 预计算（时 / 分 / 秒固定文案，模板按列绑定 hour / minute /
 * second 三键；秒列不渲染时 second 键不消费）
 */
export function buildTimeColumnArias(): Record<'hour' | 'minute' | 'second', LhTimePickerColumnAria> {
  return {
    hour: getTimePickerColumnAriaAttrs('时'),
    minute: getTimePickerColumnAriaAttrs('分'),
    second: getTimePickerColumnAriaAttrs('秒'),
  }
}

/** 保留 share 类型导出（未来 date-time 模式预留） */
export type { LhTimePickerMode }
