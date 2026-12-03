/**
 * lh-skeleton —— 骨架屏
 *
 * 结构对齐 share styles/skeleton：loading 时渲染头像占位（avatar）+
 * 文本行内容区（__content，行宽内联），否则渲染默认插槽真实内容。
 */
import type { WxComponentOptions, WxComponentInstance } from '../../types/wx'
import {
  getSkeletonAvatarClasses,
  getSkeletonClasses,
  getSkeletonRowClasses,
  getSkeletonWidths,
  LH_SKELETON_DEFAULTS,
} from './logic'
import type { LhSkeletonProps } from './logic'
import { normalizePropsKeys } from '../../utils/props'

export function createLhSkeletonOptions(): WxComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      loading: { type: Boolean, value: LH_SKELETON_DEFAULTS.loading },
      rows: { type: Number, value: LH_SKELETON_DEFAULTS.rows },
      avatar: { type: Boolean, value: LH_SKELETON_DEFAULTS.avatar },
      animated: { type: Boolean, value: LH_SKELETON_DEFAULTS.animated },
    },

    data: {
      classes: [] as string[],
      rowClasses: [] as string[],
      avatarClasses: [] as string[],
      widths: [] as string[],
    },

    observers: {
      'loading, rows, avatar, animated': function (this: WxComponentInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhSkeletonProps
        this.setData({
          classes: getSkeletonClasses(props),
          rowClasses: getSkeletonRowClasses(props),
          avatarClasses: getSkeletonAvatarClasses(props),
          widths: getSkeletonWidths(props.rows),
        })
      },
    },

    lifetimes: {
      attached(this: WxComponentInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhSkeletonProps
        this.setData({
          classes: getSkeletonClasses(props),
          rowClasses: getSkeletonRowClasses(props),
          avatarClasses: getSkeletonAvatarClasses(props),
          widths: getSkeletonWidths(props.rows),
        })
      },
    },
  }
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhSkeletonOptions())
}
