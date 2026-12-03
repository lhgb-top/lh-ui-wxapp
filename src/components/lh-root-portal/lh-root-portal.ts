/**
 * lh-root-portal —— 弹层承载（fixed 层级脱离页面树）
 *
 * 用法：弹层组件模板内 `<lh-root-portal><view class="lh-popover__popper"
 * style="pointer-events: auto;">…</view></lh-root-portal>`。zIndex 不传时
 * 由 overlay 模块自 2000 递增分配。
 */
import type { WxComponentOptions, WxComponentInstance } from '../../types/wx'
import { getPortalStyle, supportsRootPortal } from './logic'
import { nextLhZIndex } from '../../utils/overlay'

export function createLhRootPortalOptions(): WxComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      /** 层级（不传由 overlay 模块递增分配） */
      'z-index': { type: Number, value: 0 },
    },

    data: {
      useRootPortal: false,
      portalStyle: '',
      actualZIndex: 0,
    },

    lifetimes: {
      attached(this: WxComponentInstance) {
        const declared = this.properties['z-index'] as number
        const zIndex = declared && declared > 0 ? declared : nextLhZIndex()
        this.setData({
          useRootPortal: supportsRootPortal(),
          portalStyle: getPortalStyle(zIndex),
          actualZIndex: zIndex,
        })
      },
    },
  }
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhRootPortalOptions())
}
