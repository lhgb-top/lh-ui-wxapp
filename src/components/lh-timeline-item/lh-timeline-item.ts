/**
 * lh-timeline-item —— 时间线节点
 *
 * 结构对齐 share styles/timeline：圆点（__dot-wrap > __dot）+ 主体
 * （__body = 时间戳 + 内容）。位置参数（side / isLast）由父容器经
 * relations 下发，见 lh-timeline.ts。
 */
import type { WxComponentOptions, WxComponentInstance } from '../../types/wx'
import {
  getTimelineItemClasses,
  LH_TIMELINE_ITEM_DEFAULTS,
  LH_TIMELINE_ITEM_POSITION_DEFAULTS,
} from './logic'
import type { LhTimelineItemPosition, LhTimelineItemProps } from './logic'
import { normalizePropsKeys } from '../../utils/props'

/** 组件实例（data 收敛出 position 字段的类型） */
interface LhTimelineItemInstance extends WxComponentInstance {
  data: Record<string, unknown> & { position: LhTimelineItemPosition }
}

export function createLhTimelineItemOptions(): WxComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      timestamp: { type: String, value: LH_TIMELINE_ITEM_DEFAULTS.timestamp },
      type: { type: String, value: LH_TIMELINE_ITEM_DEFAULTS.type },
      hollow: { type: Boolean, value: LH_TIMELINE_ITEM_DEFAULTS.hollow },
    },

    data: {
      classes: [] as string[],
      // 父容器下发的位置参数（无父容器时兜底 left 侧非末项）
      position: { ...LH_TIMELINE_ITEM_POSITION_DEFAULTS } as LhTimelineItemPosition,
    },

    observers: {
      'timestamp, type, hollow': function (this: LhTimelineItemInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhTimelineItemProps
        this.setData({ classes: getTimelineItemClasses(props, this.data.position) })
      },
      // 父容器下发后自身变化即重算（position 由 applyTimelinePosition 整体替换）
      position: function (this: LhTimelineItemInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhTimelineItemProps
        this.setData({ classes: getTimelineItemClasses(props, this.data.position) })
      },
    },

    lifetimes: {
      attached(this: LhTimelineItemInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhTimelineItemProps
        this.setData({ classes: getTimelineItemClasses(props, this.data.position) })
      },
    },

    methods: {
      /** 父容器 lh-timeline 经 relations 下发位置参数（ alternate 交替侧 / 末项） */
      applyTimelinePosition(
        this: LhTimelineItemInstance,
        position: LhTimelineItemPosition,
      ) {
        this.setData({ position })
      },
    },
  }
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhTimelineItemOptions())
}
