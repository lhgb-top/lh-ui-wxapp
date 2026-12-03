/**
 * lh-skeleton-item —— 骨架占位块
 *
 * 单视图节点（text / rect / circle 变体），供按需拼装骨架场景独立使用；
 * lh-skeleton 容器内部直接以同类名渲染行与头像（见 lh-skeleton 端内差异登记）。
 */
import type { WxComponentOptions, WxComponentInstance } from '../../types/wx'
import { getSkeletonItemClasses, LH_SKELETON_ITEM_DEFAULTS } from './logic'
import type { LhSkeletonItemProps } from './logic'
import { normalizePropsKeys } from '../../utils/props'

export function createLhSkeletonItemOptions(): WxComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      variant: { type: String, value: LH_SKELETON_ITEM_DEFAULTS.variant },
      animated: { type: Boolean, value: LH_SKELETON_ITEM_DEFAULTS.animated },
    },

    data: {
      classes: [] as string[],
    },

    observers: {
      'variant, animated': function (this: WxComponentInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhSkeletonItemProps
        this.setData({ classes: getSkeletonItemClasses(props) })
      },
    },

    lifetimes: {
      attached(this: WxComponentInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhSkeletonItemProps
        this.setData({ classes: getSkeletonItemClasses(props) })
      },
    },
  }
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhSkeletonItemOptions())
}
