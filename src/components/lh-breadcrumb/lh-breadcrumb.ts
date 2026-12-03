/**
 * lh-breadcrumb —— 面包屑导航
 *
 * 结构对齐 share styles/breadcrumb：容器（__list 列表槽）+ lh-breadcrumb-item
 * 子节点（relations child）。折叠 / 展开状态由容器承载并下发。
 */
import type { WxComponentOptions, WxComponentInstance } from '../../types/wx'
import {
  buildBreadcrumbItemPositions,
  getBreadcrumbClasses,
  LH_BREADCRUMB_DEFAULTS,
} from './logic'
import { normalizePropsKeys } from '../../utils/props'

/** 子节点实例句柄类型 */
interface LhBreadcrumbItemNode extends WxComponentInstance {
  applyBreadcrumbPosition(position: {
    index: number
    isLast: boolean
    isHidden: boolean
    ellipsisBefore: boolean
    separator: string
  }): void
}

/** 组件实例（追加本组件自定义方法） */
interface LhBreadcrumbInstance extends WxComponentInstance {
  updateBreadcrumbItems(): void
}

/** relations 选择器（相对本组件目录的子组件路径） */
const ITEM_RELATION = '../lh-breadcrumb-item/lh-breadcrumb-item'

export function createLhBreadcrumbOptions(): WxComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      separator: { type: String, value: LH_BREADCRUMB_DEFAULTS.separator },
      'max-items': { type: Number, value: LH_BREADCRUMB_DEFAULTS.maxItems },
    },

    data: {
      classes: [] as string[],
      expanded: false,
    },

    observers: {
      separator(this: LhBreadcrumbInstance) {
        this.updateBreadcrumbItems()
      },
    },

    lifetimes: {
      attached(this: LhBreadcrumbInstance) {
        this.setData({ classes: getBreadcrumbClasses() })
      },
    },

    relations: {
      [ITEM_RELATION]: {
        type: 'child',
        linked(this: LhBreadcrumbInstance) {
          this.updateBreadcrumbItems()
        },
        unlinked(this: LhBreadcrumbInstance) {
          this.updateBreadcrumbItems()
        },
      },
    },

    methods: {
      updateBreadcrumbItems(this: LhBreadcrumbInstance) {
        const props = normalizePropsKeys(this.properties) as { separator: string; maxItems: number }
        const nodes = this.getRelationNodes(ITEM_RELATION) as LhBreadcrumbItemNode[]
        const maxItems = this.data.expanded ? 0 : props.maxItems
        const positions = buildBreadcrumbItemPositions(nodes.length, maxItems, props.separator)
        nodes.forEach((node, index) => {
          node.applyBreadcrumbPosition(positions[index])
        })
      },
      /** 展开折叠（子项省略号按钮经 parent relations 反向调用） */
      expand(this: LhBreadcrumbInstance) {
        this.setData({ expanded: true })
        this.updateBreadcrumbItems()
      },
    },
  }
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhBreadcrumbOptions())
}
