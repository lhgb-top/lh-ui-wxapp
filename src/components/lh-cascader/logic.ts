/**
 * lh-cascader 组件逻辑胶水（引 share core 纯函数）
 *
 * 【契约】与 plus / uniapp 的 Cascader props 对齐：modelValue / options /
 * size / disabled / clearable / placeholder / readonly / showAllLevels /
 * checkStrictly / emitPath / multiple / cascading / separator / collapseTags /
 * filterable。事件 update:model-value / change。share 的 findPathByValues /
 * getPanelItems / searchNodes / expandLastValue / getCascaderClassNames 是真源。
 *
 * 【端内机制】每列一个 scroll-view 承载（MP view 无可靠溢出滚动，同
 * uniapp 口径）；filterable 输入框在弹层内；面板层级路径由 expandedValues
 * 驱动级联展开。multiple 端上暂不支持（tags 展示需额外插槽基建，docs
 * 登记；checkStrictly 任意级选择已覆盖主要场景）。cascading 悬停展开仅
 * H5，本端一律点击展开。collapseTags 折叠形态简化为全量展示。
 */
import {
  expandLastValue,
  findPathByValues,
  getChildren,
  getCascaderClassNames,
  getCascaderTriggerAria,
  getField,
  getPanelItems,
  searchNodes,
} from '@lh-ui/share/lib/core/cascader/logic'
import type {
  LhCascaderItemConfig,
  LhCascaderNode,
  LhCascaderPanelItem,
} from '@lh-ui/share/lib/core/cascader/types'
import type { LhPlacement } from '@lh-ui/share/lib/core/shared/popper'
import type { LhComponentSize } from '@lh-ui/share/lib/core/shared/types'
import { styleToString } from '../../utils/props'

/** cascader 组件的属性 */
export interface LhCascaderProps {
  /** 当前值（emitPath 时为路径数组，否则为末级值数组） */
  modelValue: Array<string | number>
  /** 级联数据 */
  options: LhCascaderNode[]
  /** 尺寸 */
  size: LhComponentSize | ''
  /** 禁用 */
  disabled: boolean
  /** 可清空 */
  clearable: boolean
  /** 占位符 */
  placeholder: string
  /** 只读 */
  readonly: boolean
  /** 展示完整路径 */
  showAllLevels: boolean
  /** 父子节点不关联（选择任意一级） */
  checkStrictly: boolean
  /** 返回路径数组（false 只返回末级值） */
  emitPath: boolean
  /** 多选（端上暂不支持，登记降级） */
  multiple: boolean
  /** 父子关联（级联选择） */
  cascading: boolean
  /** 路径分隔符 */
  separator: string
  /** 折叠 tags（端上简化为全量展示） */
  collapseTags: boolean
  /** 可筛选 */
  filterable: boolean
  /** 自定义字段配置 */
  itemConfig: LhCascaderItemConfig | undefined
  /** 弹出方位 */
  placement: LhPlacement
}

/** 默认值与 plus / uniapp 的 withDefaults 一致 */
export const LH_CASCADER_DEFAULTS: LhCascaderProps = {
  modelValue: [],
  options: [],
  size: '',
  disabled: false,
  clearable: true,
  placeholder: '',
  readonly: false,
  showAllLevels: true,
  checkStrictly: false,
  emitPath: true,
  multiple: false,
  cascading: true,
  separator: '/',
  collapseTags: false,
  filterable: false,
  itemConfig: undefined,
  placement: 'bottom',
}

/** 容器 class 列表（share getCascaderClassNames 真源） */
export function getCascaderClasses(props: LhCascaderProps, innerVisible: boolean): string[] {
  return getCascaderClassNames({
    size: props.size,
    disabled: props.disabled,
    visible: innerVisible,
    readonly: props.readonly,
  })
}

/**
 * 展示文案：emitPath=false 时先用 share expandLastValue 还原完整路径；
 * showAllLevels=false 只取末级 label；分隔符走 props.separator
 *（share getSelectedLabelPath 固定 ' / '，故这里按节点标签自行拼接）。
 */
export function getCascaderDisplayText(props: LhCascaderProps): string {
  const value = props.modelValue ?? []
  if (value.length === 0) return ''
  const options = (props.options ?? []) as LhCascaderNode[]
  const cfg = props.itemConfig ?? {}
  const last = value[value.length - 1]
  const pathValues = props.emitPath ? value : (expandLastValue(options, last, cfg) ?? value)
  const nodes = findPathByValues(options, pathValues, cfg)?.nodes ?? []
  const labels = nodes.map((node) => getField<string>(node, 'label', cfg.label))
  if (labels.length === 0) return ''
  if (!props.showAllLevels) return labels[labels.length - 1]
  return labels.join(props.separator)
}

/** 搜索（share searchNodes 真源，限 50 条） */
export function searchCascaderNodes(
  options: LhCascaderNode[],
  keyword: string,
  itemConfig?: LhCascaderItemConfig,
) {
  return searchNodes(options as LhCascaderNode[], keyword, undefined, itemConfig ?? {}, 50)
}

/**
 * 多选切换（uniapp 同构）：路径已存在 → 移除，否则追加；返回新集合与
 * 是否已选中。比较用 join(',')（值可为 string | number）。
 */
export function toggleCascaderMultiPath(
  selected: Array<Array<string | number>>,
  path: Array<string | number>,
): { next: Array<Array<string | number>>; exists: boolean } {
  const key = path.join(',')
  const exists = selected.some((item) => item.join(',') === key)
  return {
    next: exists ? selected.filter((item) => item.join(',') !== key) : [...selected, path],
    exists,
  }
}

/** 多选值口径（uniapp 同构）：发末级值数组 */
export function multiPathsToValues(
  selected: Array<Array<string | number>>,
): Array<string | number> {
  return selected.map((path) => path[path.length - 1])
}

/**
 * 触发器标签视图：路径 label join 分隔符；collapseTags 时只展示 1 条，
 * 余量以 +N 计数（uniapp visibleTags / showTagMore 同构）。
 */
export function buildCascaderTags(
  props: LhCascaderProps,
  selected: Array<Array<string | number>>,
): { tags: string[]; moreCount: number } {
  const options = (props.options ?? []) as LhCascaderNode[]
  const cfg = props.itemConfig ?? {}
  const tags = selected.map((path) => {
    const nodes = findPathByValues(options, path, cfg)?.nodes ?? []
    const labels = nodes.map((node) => getField<string>(node, 'label', cfg.label))
    return labels.length > 0 ? labels.join(props.separator) : String(path[path.length - 1])
  })
  if (props.collapseTags && tags.length > 1) {
    return { tags: tags.slice(0, 1), moreCount: tags.length - 1 }
  }
  return { tags, moreCount: 0 }
}

/**
 * 面板列（share getPanelItems 真源，按 expandedValues 逐级展开）。
 * getPanelItems 的 expandedValues 入参是 Set（标记本列哪项处于展开态），
 * 逐列深入时用 getChildren 下钻。
 */
export function getCascaderColumns(
  options: LhCascaderNode[],
  expandedValues: Array<string | number>,
  itemConfig?: LhCascaderItemConfig,
): LhCascaderPanelItem[][] {
  const cfg = itemConfig ?? {}
  const expandedSet = new Set(expandedValues)
  const columns: LhCascaderPanelItem[][] = [getPanelItems(options, expandedSet, cfg)]
  let current = options
  for (const expanded of expandedValues) {
    const target = current.find(
      (node) => getField<string | number>(node, 'value', cfg.value) === expanded,
    )
    if (!target) break
    const children = getChildren(target, cfg)
    if (children.length === 0) break
    columns.push(getPanelItems(children, expandedSet, cfg))
    current = children
  }
  return columns
}

/** 选项 class 列表 */
export function getCascaderItemClasses(
  item: LhCascaderPanelItem,
  selected: boolean,
): string[] {
  const classes = ['lh-cascader__item']
  if (selected) classes.push('lh-cascader__item--selected')
  if (item.isDisabled) classes.push('lh-cascader__item--disabled')
  if (item.isExpanded) classes.push('lh-cascader__item--expanded')
  return classes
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
 * 触发器的 aria 属性包（share getCascaderTriggerAria 真源展平）
 *
 * aria-expanded + aria-haspopup="listbox" + aria-controls（指向弹层面板 id，
 * 未渲染时空串不引用）。
 */
export interface LhCascaderTriggerAria {
  expanded: boolean
  haspopup: string
  controls: string
}

export function getCascaderTriggerAriaAttrs(
  visible: boolean,
  panelId?: string,
): LhCascaderTriggerAria {
  const aria = getCascaderTriggerAria(visible, panelId)
  return {
    expanded: aria['aria-expanded'] === true,
    haspopup: typeof aria['aria-haspopup'] === 'string' ? String(aria['aria-haspopup']) : '',
    controls: typeof aria['aria-controls'] === 'string' ? String(aria['aria-controls']) : '',
  }
}

/** 选中路径（share findPathByValues 真源，用于 change 事件回传 path） */
export function findCascaderPath(
  options: LhCascaderNode[],
  values: Array<string | number>,
  itemConfig?: LhCascaderItemConfig,
) {
  return findPathByValues(options as LhCascaderNode[], values, itemConfig ?? {})
}
