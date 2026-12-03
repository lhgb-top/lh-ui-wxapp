/**
 * lh-virtual-list 组件逻辑胶水（引 share core 纯函数）
 *
 * 【契约】与 plus / uniapp 的 VirtualList props 对齐（端内可行子集）：
 * data / height / item-height / overscan。share 的 computeRange（shared
 * 内核）与 LH_VIRTUAL_ITEM_SIZE 是真源；动态高度（itemSize 函数）端上
 * 不接入（见降级登记）。
 *
 * 【端内机制】scroll-view 承载滚动视口（MP view 无可靠溢出滚动），
 * phantom 撑总高 + window translateY 开窗；项文案取 data 项的 text 字段
 * （回退 String(item)）。
 *
 * 【端内降级登记】
 * - itemSize 动态高度不接入：函数无法跨 properties 传递，端上仅支持
 *   item-size 声明式定高（与 uniapp MP 端口径一致，MP 无 ResizeObserver）
 * - default 插槽自定义项模板不接入：MP 无作用域插槽，项内无法拿到
 *   index / item 数据；项文案走 text 字段
 * - aria：share core 无 virtual-list 专属 aria 函数，端侧轻量口径：
 *   滚动视口 role=list，项 role=listitem
 */
import { computeRange } from '@lh-ui/share/lib/core/shared/virtual'
import {
  LH_VIRTUAL_ITEM_SIZE,
  getVirtualListClassNames,
} from '@lh-ui/share/lib/core/virtual-list/logic'
import { styleToString } from '../../utils/props'

/** 项渲染数据 */
export interface LhVirtualItemView {
  key: number
  text: string
  style: string
  /** 项角色（端侧口径：role=listitem） */
  ariaRole: string
}

/** 滚动视口的 aria 属性包（端侧轻量口径：role="list"） */
export function getVirtualListAriaAttrs(): { role: string } {
  return { role: 'list' }
}

/** virtual-list 组件的属性 */
export interface LhVirtualListProps {
  /** 数据源（项文案取 text 字段，回退 String(item)） */
  data: Array<Record<string, unknown> | string | number>
  /** 容器高度（数字为 px） */
  height: number | string
  /** 定高模式的项高 */
  itemSize: number
  /** 过扫描项数 */
  overscan: number
}

/** 默认值与 plus / uniapp 的 withDefaults 一致（端内可行子集） */
export const LH_VIRTUAL_LIST_DEFAULTS: LhVirtualListProps = {
  data: [],
  height: 300,
  itemSize: LH_VIRTUAL_ITEM_SIZE,
  overscan: 2,
}

/** 容器 class 列表（share getVirtualListClassNames 真源） */
export function getVirtualListClasses(): string[] {
  return getVirtualListClassNames()
}

/**
 * 视口高度兜底：scroll-view 布局完成前（attached 阶段）度量必然落空，
 * 先以数值型 height prop 作为视口高度——computeRange 拿到 0 视口会退化
 * 成只渲染 overscan*2 项（约 4 项），列表下半部永久空白。
 * 字符串 height（如 '50vh'）在度量完成前返回 0，由 ready 度量校准。
 */
export function getViewportFallback(props: LhVirtualListProps): number {
  return typeof props.height === 'number' && props.height > 0 ? props.height : 0
}

/** 项文案（data 项的 text 字段，回退 String(item)） */
export function getItemText(
  item: Record<string, unknown> | string | number | null | undefined,
): string {
  if (item == null) return ''
  if (typeof item === 'string' || typeof item === 'number') return String(item)
  const text = item.text
  return typeof text === 'string' ? text : String(item)
}

/**
 * 可视窗口（share computeRange 真源）+ 项渲染数据。
 */
export function buildVirtualListView(
  props: LhVirtualListProps,
  scrollTop: number,
  viewportHeight: number,
): {
  range: { start: number; end: number; offsetY: number; totalHeight: number }
  items: LhVirtualItemView[]
  phantomStyle: string
  windowStyle: string
  containerStyle: string
} {
  const range = computeRange(
    scrollTop,
    viewportHeight,
    props.itemSize,
    props.data.length,
    props.overscan,
  )
  const items: LhVirtualItemView[] = []
  for (let index = range.start; index < range.end; index += 1) {
    items.push({
      key: index,
      text: getItemText(props.data[index]),
      style: styleToString({ height: props.itemSize + 'px' }),
      ariaRole: 'listitem',
    })
  }
  return {
    range,
    items,
    phantomStyle: styleToString({ height: range.totalHeight + 'px' }),
    windowStyle: styleToString({ transform: 'translateY(' + range.offsetY + 'px)' }),
    containerStyle: styleToString(
      typeof props.height === 'number'
        ? { height: props.height + 'px' }
        : { height: String(props.height) },
    ),
  }
}
