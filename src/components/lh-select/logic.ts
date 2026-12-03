/**
 * lh-select 组件逻辑胶水（引 share core 纯函数）
 *
 * 【契约】与 plus / uniapp 的 Select props 对齐：modelValue / options /
 * size / disabled / clearable / placeholder / filterable / placement。
 * 事件 update:model-value / change / visible-change。share 的
 * findSelectOption 是取值真源。
 *
 * 【端内机制】弹层走 root-portal + 两帧异步度量（matchTriggerWidth，
 * 下拉框语义）；filterable 的输入框在弹层内（MP 无触发器内 input 聚焦
 * 语义）；选项列表为 scroll-view 承载。键盘导航不启用（MP 无键盘事件，
 * 点击即选中关闭，同 uniapp 登记）。
 */
import { findSelectOption, getSelectTriggerAria } from '@lh-ui/share/lib/core/select/logic'
import type {
  LhSelectOption,
  LhSelectState,
} from '@lh-ui/share/lib/core/select/types'
import type { LhPlacement } from '@lh-ui/share/lib/core/shared/popper'
import type { LhComponentSize } from '@lh-ui/share/lib/core/shared/types'
import { styleToString } from '../../utils/props'

/** select 组件的属性 */
export interface LhSelectProps {
  /** 当前值 */
  modelValue: string | number | undefined
  /** 选项（label / value / disabled） */
  options: LhSelectOption[]
  /** 尺寸 */
  size: LhComponentSize | ''
  /** 禁用 */
  disabled: boolean
  /** 可清空 */
  clearable: boolean
  /** 占位符 */
  placeholder: string
  /** 可筛选（端上输入框在弹层内） */
  filterable: boolean
  /** 弹出方位 */
  placement: LhPlacement
}

/** 默认值与 plus / uniapp 的 withDefaults 一致 */
export const LH_SELECT_DEFAULTS: LhSelectProps = {
  modelValue: undefined,
  options: [],
  size: '',
  disabled: false,
  clearable: false,
  placeholder: '',
  filterable: false,
  placement: 'bottom',
}

/** 容器 class 列表 */
export function getSelectClasses(props: LhSelectProps, innerVisible: boolean): string[] {
  const classes = ['lh-select']
  if (props.size) classes.push(`lh-select--${props.size}`)
  if (props.disabled) classes.push('lh-select--disabled')
  if (innerVisible) classes.push('lh-select--visible')
  return classes
}

/** 选中项 label（share findSelectOption 真源） */
export function getSelectDisplayLabel(props: LhSelectProps): string {
  const option = findSelectOption(props.options, props.modelValue)
  return option?.label ?? ''
}

/** filterable 过滤（大小写不敏感，label / value 字符串形态） */
export function filterSelectOptions(
  options: LhSelectOption[],
  keyword: string,
): LhSelectOption[] {
  const key = keyword.trim().toLowerCase()
  if (!key) return options
  return options.filter((option) => {
    const label = String(option.label ?? '').toLowerCase()
    const value = String(option.value ?? '').toLowerCase()
    return label.includes(key) || value.includes(key)
  })
}

/** 弹层初始 style（隐藏占位） */
export function getInitialPopperStyle(): string {
  return styleToString({
    position: 'fixed',
    top: '0',
    left: '0',
    visibility: 'hidden',
    'pointer-events': 'auto',
  })
}

/** 弹层最终 style（度量结果 + 触发器宽度） */
export function buildPopperStyle(
  top: number,
  left: number,
  zIndex: number,
  triggerWidth: number | null,
): string {
  const width = triggerWidth ? `width: ${Math.round(triggerWidth)}px;` : ''
  return `${styleToString({
    position: 'fixed',
    top: `${Math.round(top)}px`,
    left: `${Math.round(left)}px`,
    visibility: 'visible',
    'pointer-events': 'auto',
    'z-index': String(zIndex),
  })} ${width}`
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

/** 选项 class 列表 */
export function getSelectOptionClasses(
  option: LhSelectOption,
  selected: boolean,
): string[] {
  const classes = ['lh-select__option']
  if (selected) classes.push('lh-select__option--selected')
  if (option.disabled) classes.push('lh-select__option--disabled')
  return classes
}

/** share state 兼容形态（classified 高亮索引由组件 data 管理） */
export function toSelectState(
  options: LhSelectOption[],
  highlightedIndex: number,
): LhSelectState {
  return { options, highlightedIndex }
}

/**
 * 触发器的 aria 属性包（share getSelectTriggerAria 真源展平）
 *
 * role="combobox" + aria-expanded + aria-haspopup="listbox" +
 * aria-controls（指向弹层列表盒 id，未渲染时空串不引用）。端上无键盘
 * 导航，aria-activedescendant 不落图（share 在 highlightedIndex 有效时
 * 输出，端上高亮仅滤波列表交互产物，引用语义不变）。
 */
export interface LhSelectTriggerAria {
  role: string
  expanded: boolean
  haspopup: string
  controls: string
}

export function getSelectTriggerAriaAttrs(
  visible: boolean,
  panelId?: string,
): LhSelectTriggerAria {
  const aria = getSelectTriggerAria({
    visible,
    listboxId: panelId,
    highlightedIndex: -1,
  })
  return {
    role: typeof aria.role === 'string' ? String(aria.role) : 'combobox',
    expanded: aria['aria-expanded'] === true,
    haspopup: typeof aria['aria-haspopup'] === 'string' ? String(aria['aria-haspopup']) : '',
    controls: typeof aria['aria-controls'] === 'string' ? String(aria['aria-controls']) : '',
  }
}
