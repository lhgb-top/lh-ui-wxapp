/**
 * lh-anchor 组件逻辑胶水（引 share core 纯函数）
 *
 * 【契约】与 plus / uniapp 的 Anchor props 对齐：items / target / scrollTop /
 * offset / direction / smooth。事件 change / click / update:scrollIntoView。
 * share 的 flattenAnchorItems / collectAnchorIds / resolveActiveAnchor /
 * getAnchorClassNames / getAnchorLinkClassNames 是真源。
 *
 * 【端内机制】锚点节点在使用者页面里（组件外），度量一律走页面级
 * SelectorQuery（wx.createSelectorQuery，非组件作用域）。滚动联动经
 * scrollTop prop 注入；点击定位先抛 update:scrollIntoView 事件由使用者
 * 绑 scroll-view 的 scroll-into-view，未传 target 时 wx.pageScrollTo 兜底
 * （plus 的 <a href="#id"> 在小程序无锚点语义，改 view 自绘点击）。
 */
import {
  collectAnchorIds,
  flattenAnchorItems,
  getAnchorClassNames,
  getAnchorLinkClassNames,
  resolveActiveAnchor,
} from '@lh-ui/share/lib/core/anchor/logic'
import type { LhAnchorItem } from '@lh-ui/share/lib/core/anchor/types'

/** anchor 组件的属性 */
export interface LhAnchorProps {
  /** 锚点列表（id / title / children 嵌套） */
  items: LhAnchorItem[]
  /** 锚定 scroll-view 标记（传了即走事件契约，不传走页面级滚动） */
  target: string
  /** 滚动高度注入（detail.scrollTop） */
  scrollTop: number
  /** 顶部偏移（激活判定与滚动定位） */
  offset: number
  /** 排列方向 */
  direction: 'vertical' | 'horizontal'
  /** 平滑滚动（页面级滚动兜底用） */
  smooth: boolean
}

/** 默认值与 plus 的 withDefaults 一致 */
export const LH_ANCHOR_DEFAULTS: LhAnchorProps = {
  items: [],
  target: '',
  scrollTop: 0,
  offset: 0,
  direction: 'vertical',
  smooth: true,
}

/** 扁平化锚点（share 真源，含层级） */
export function getFlatAnchorItems(items: LhAnchorItem[]) {
  return flattenAnchorItems(items)
}

/** 锚点 id 列表（share 真源） */
export function getAnchorIds(items: LhAnchorItem[]): string[] {
  return collectAnchorIds(items)
}

/** 容器 class 列表（share 真源） */
export function getAnchorClasses(direction: string): string[] {
  return getAnchorClassNames({ direction })
}

/** 链接项 class 列表（share 真源 + active / level） */
export function getAnchorLinkClasses(active: boolean, level: number): string[] {
  return getAnchorLinkClassNames({ active, level })
}

/** 激活锚点判定（share 真源：找最后一个 offset <= currentTop 的锚点） */
export function resolveActiveAnchorId(
  ids: string[],
  offsets: number[],
  currentTop: number,
): string {
  return resolveActiveAnchor(ids, offsets, currentTop)
}
