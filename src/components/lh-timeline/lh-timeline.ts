/**
 * lh-timeline —— 时间线
 *
 * 结构对齐 share styles/timeline：容器只承轴线上下文（轴线由 CSS 伪元素绘制），
 * 子节点为 lh-timeline-item（relations child）。子项的交替侧与末项标记由
 * 本组件在 link/unlink 与 mode 变化时重算下发（见 logic.ts 端内机制登记）。
 */
import type { WxComponentOptions, WxComponentInstance } from '../../types/wx'
import {
  buildTimelineItemPositions,
  getTimelineClasses,
  LH_TIMELINE_DEFAULTS,
} from './logic'
import type { LhTimelineProps } from './logic'
import { normalizePropsKeys } from '../../utils/props'

/** 子节点实例句柄类型（lh-timeline-item 暴露的下发方法） */
interface LhTimelineItemNode extends WxComponentInstance {
  applyTimelinePosition(position: {
    side: 'left' | 'right'
    isLast: boolean
    mode: 'left' | 'alternate'
  }): void
}

/** 组件实例（追加本组件自定义方法） */
interface LhTimelineInstance extends WxComponentInstance {
  updateItemPositions(mode: LhTimelineProps['mode']): void
}

/** relations 选择器（相对本组件目录的子组件路径） */
const ITEM_RELATION = '../lh-timeline-item/lh-timeline-item'

export function createLhTimelineOptions(): WxComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      mode: { type: String, value: LH_TIMELINE_DEFAULTS.mode },
    },

    data: {
      classes: [] as string[],
    },

    observers: {
      mode: function (this: LhTimelineInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhTimelineProps
        this.setData({ classes: getTimelineClasses(props) })
        this.updateItemPositions(props.mode)
      },
    },

    lifetimes: {
      attached(this: LhTimelineInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhTimelineProps
        this.setData({ classes: getTimelineClasses(props) })
        this.updateItemPositions(props.mode)
      },
    },

    relations: {
      [ITEM_RELATION]: {
        type: 'child',
        // 子节点挂载/卸载后重算全部位置参数（linked/unlinked 时机由框架保证）
        linked(this: LhTimelineInstance) {
          const props = normalizePropsKeys(this.properties) as unknown as LhTimelineProps
          this.updateItemPositions(props.mode)
        },
        unlinked(this: LhTimelineInstance) {
          const props = normalizePropsKeys(this.properties) as unknown as LhTimelineProps
          this.updateItemPositions(props.mode)
        },
      },
    },

    methods: {
      updateItemPositions(this: LhTimelineInstance, mode: LhTimelineProps['mode']) {
        const nodes = this.getRelationNodes(ITEM_RELATION) as LhTimelineItemNode[]
        const positions = buildTimelineItemPositions(nodes.length, mode)
        nodes.forEach((node, index) => {
          node.applyTimelinePosition(positions[index])
        })
      },
    },
  }
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhTimelineOptions())
}
