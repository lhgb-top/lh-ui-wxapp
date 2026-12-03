/**
 * lh-anchor —— 锚点导航
 *
 * 结构对齐 share styles/anchor：容器（方向修饰）+ __list > __item > __link。
 * 锚点节点在使用者页面内，度量走页面级 SelectorQuery；点击抛
 * update:scrollIntoView 事件（绑定 scroll-view 的 scroll-into-view），
 * 未传 target 时 wx.pageScrollTo({selector}) 兜底。
 */
import type { WxComponentOptions, WxComponentInstance } from '../../types/wx'
import {
  getAnchorClasses,
  getAnchorIds,
  getAnchorLinkClasses,
  getFlatAnchorItems,
  LH_ANCHOR_DEFAULTS,
  resolveActiveAnchorId,
} from './logic'
import type { LhAnchorProps } from './logic'
import { normalizePropsKeys } from '../../utils/props'
import { measurePageRect } from '../../utils/measure'

interface LhAnchorInstance extends WxComponentInstance {
  updateActive(): Promise<void>
}

export function createLhAnchorOptions(): WxComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      items: { type: Array, value: LH_ANCHOR_DEFAULTS.items },
      target: { type: String, value: LH_ANCHOR_DEFAULTS.target },
      'scroll-top': { type: Number, value: LH_ANCHOR_DEFAULTS.scrollTop },
      offset: { type: Number, value: LH_ANCHOR_DEFAULTS.offset },
      direction: { type: String, value: LH_ANCHOR_DEFAULTS.direction },
      smooth: { type: Boolean, value: LH_ANCHOR_DEFAULTS.smooth },
    },

    data: {
      classes: [] as string[],
      flatItems: [] as { id: string; title: string; level: number }[],
      activeId: '',
      linkClasses: {} as Record<string, string[]>,
    },

    observers: {
      'items, direction': function (this: LhAnchorInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhAnchorProps
        const flat = getFlatAnchorItems(props.items)
        const linkClasses: Record<string, string[]> = {}
        flat.forEach((item) => {
          linkClasses[item.id] = getAnchorLinkClasses(false, item.level)
        })
        this.setData({
          classes: getAnchorClasses(props.direction),
          flatItems: flat,
          linkClasses,
        })
        void this.updateActive()
      },
      'scroll-top, offset': function (this: LhAnchorInstance) {
        void this.updateActive()
      },
    },

    lifetimes: {
      attached(this: LhAnchorInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhAnchorProps
        const flat = getFlatAnchorItems(props.items)
        this.setData({
          classes: getAnchorClasses(props.direction),
          flatItems: flat,
        })
        void this.updateActive()
      },
    },

    methods: {
      /** 量页面内锚点位置 → 推导激活项（度量失败保持原激活） */
      async updateActive(this: LhAnchorInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhAnchorProps
        const ids = getAnchorIds(props.items)
        if (ids.length === 0) return
        const offsets: number[] = []
        for (const id of ids) {
          const rect = await measurePageRect(`#${id}`)
          if (!rect) return // 度量失败保持原状（页面可能尚未渲染锚点）
          offsets.push(rect.top + Number(props.scrollTop))
        }
        const active = resolveActiveAnchorId(ids, offsets, Number(props.scrollTop) + Number(props.offset))
        const linkClasses = { ...(this.data.linkClasses as Record<string, string[]>) }
        const flat = this.data.flatItems as { id: string; title: string; level: number }[]
        flat.forEach((item) => {
          linkClasses[item.id] = getAnchorLinkClasses(item.id === active, item.level)
        })
        const prev = this.data.activeId
        this.setData({ activeId: active, linkClasses })
        if (prev !== active) {
          this.triggerEvent('change', { id: active })
        }
      },
      /** 点击锚点链接：事件契约优先，无 target 走页面级滚动兜底 */
      onLinkTap(this: LhAnchorInstance, event: { currentTarget?: { dataset?: { id?: string } } }) {
        const id = event.currentTarget?.dataset?.id
        if (typeof id !== 'string') return
        const props = normalizePropsKeys(this.properties) as unknown as LhAnchorProps
        this.triggerEvent('click', { id })
        if (props.target) {
          this.triggerEvent('update:scrollIntoView', { id })
          return
        }
        if (typeof wx !== 'undefined' && typeof wx.pageScrollTo === 'function') {
          wx.pageScrollTo({
            selector: `#${id}`,
            duration: props.smooth ? 300 : 0,
          })
        }
      },
    },
  }
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhAnchorOptions())
}
