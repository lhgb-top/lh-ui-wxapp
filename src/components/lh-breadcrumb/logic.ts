/**
 * lh-breadcrumb 组件逻辑胶水（引 share core 纯函数）
 *
 * 【契约】与 plus / uniapp 的 Breadcrumb props 对齐：separator / maxItems。
 * share 的 getCollapsedHiddenIndexes / getEllipsisBeforeIndex 是折叠计算真源。
 *
 * 【端内机制】uniapp 用 provide/inject + token 注册表收集子项；小程序原生
 * 没有 provide/inject，本端用 Component relations（type: 'child'）联动：
 * 子节点 link/unlink 时容器重算每项的 index / isLast / isHidden /
 * ellipsisBefore / separator 并经子组件方法下发（同 lh-timeline 范式）。
 * 折叠展开（点省略号按钮）由容器 expanded data 承载，子项经 parent
 * relations 反向调用容器 expand。
 *
 * 【端内差异】aria-label 文案 uniapp 走 share locales；本端组件层尚无
 * locale 消费通路，暂以固定中文文案（全局 locale 的接入见 config-provider
 * 后续批次），/ui 文案不新增副本。
 */
import {
  getEllipsisBeforeIndex,
  getCollapsedHiddenIndexes,
} from '@lh-ui/share/lib/core/breadcrumb/logic'

/** breadcrumb 组件的属性 */
export interface LhBreadcrumbProps {
  /** 分隔符 */
  separator: string
  /** 最大展示项数（0 或 < 2 表示不折叠） */
  maxItems: number
}

/** 默认值与 plus 的 withDefaults 一致 */
export const LH_BREADCRUMB_DEFAULTS: LhBreadcrumbProps = {
  separator: '/',
  maxItems: 0,
}

/** 容器 class 列表 */
export function getBreadcrumbClasses(): string[] {
  return ['lh-breadcrumb']
}

/** 折叠时被隐藏的项序号（share 真源） */
export function getBreadcrumbHiddenIndexes(total: number, maxItems: number): number[] {
  return getCollapsedHiddenIndexes({ total, maxItems })
}

/** 省略号渲染在哪一项之前（-1 表示不渲染） */
export function getBreadcrumbEllipsisBeforeIndex(total: number, maxItems: number): number {
  return getEllipsisBeforeIndex({ total, maxItems })
}

/**
 * 重算全部子项的视图参数（容器经 relations 下发）。
 * @param total 子项总数
 * @param maxItems 生效最大项数（展开后为 0）
 */
export function buildBreadcrumbItemPositions(
  total: number,
  maxItems: number,
  separator: string,
): {
  index: number
  isLast: boolean
  isHidden: boolean
  ellipsisBefore: boolean
  separator: string
}[] {
  const hidden = getBreadcrumbHiddenIndexes(total, maxItems)
  const ellipsis = getBreadcrumbEllipsisBeforeIndex(total, maxItems)
  const positions: {
    index: number
    isLast: boolean
    isHidden: boolean
    ellipsisBefore: boolean
    separator: string
  }[] = []
  for (let i = 0; i < total; i += 1) {
    positions.push({
      index: i,
      isLast: i === total - 1,
      isHidden: hidden.includes(i),
      ellipsisBefore: ellipsis === i,
      separator,
    })
  }
  return positions
}
