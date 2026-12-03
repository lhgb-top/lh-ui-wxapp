/**
 * lh-virtual-list —— 虚拟列表
 *
 * scroll-view 承载滚动视口 + phantom 撑总高 + window translateY 开窗
 * （share computeRange 真源）。
 *
 * 【aria】滚动视口 role=list，窗口项 role=listitem（端侧轻量口径）。
 */
import type { WxComponentOptions, WxComponentInstance } from '../../types/wx'
import {
  buildVirtualListView,
  getVirtualListAriaAttrs,
  getVirtualListClasses,
  getViewportFallback,
  LH_VIRTUAL_LIST_DEFAULTS,
} from './logic'
import type { LhVirtualListProps } from './logic'
import { normalizePropsKeys } from '../../utils/props'
import { measureRect } from '../../utils/measure'

interface LhVirtualListInstance extends WxComponentInstance {
  rootId: string
  buildViewState(): void
  measureViewport(): Promise<void>
}

/** 实例唯一 id 序号 */
let virtualListSeq = 0

export function createLhVirtualListOptions(): WxComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      data: { type: Array, value: LH_VIRTUAL_LIST_DEFAULTS.data },
      height: { type: null, value: LH_VIRTUAL_LIST_DEFAULTS.height },
      'item-size': { type: Number, value: LH_VIRTUAL_LIST_DEFAULTS.itemSize },
      overscan: { type: Number, value: LH_VIRTUAL_LIST_DEFAULTS.overscan },
    },

    data: {
      classes: [] as string[],
      items: [] as Array<{ key: number; text: string; style: string; ariaRole: string }>,
      containerStyle: '',
      phantomStyle: '',
      windowStyle: '',
      scrollTop: 0,
      viewportHeight: 0,
      // 滚动视口角色（端侧口径：role=list）
      listAriaRole: 'list',
    },

    observers: {
      // height 变化后旧度量失效：回到数值兜底（字符串高度待 ready 重新度量）
      height: function (this: LhVirtualListInstance, value: number | string) {
        const fallback = typeof value === 'number' && value > 0 ? value : 0
        this.setData({ viewportHeight: fallback })
        this.buildViewState()
      },
      'data, item-size, overscan': function (this: LhVirtualListInstance) {
        this.buildViewState()
      },
    },

    lifetimes: {
      attached(this: LhVirtualListInstance) {
        virtualListSeq += 1
        this.rootId = 'lh-virtual-list-' + virtualListSeq
        const props = normalizePropsKeys(this.properties) as unknown as LhVirtualListProps
        // 数值型 height 为 0 / 负值时容器高度为 0，无法滚动——开发期告警（不阻断）
        if (typeof props.height === 'number' && !(props.height > 0)) {
          console.warn('[lh-virtual-list] height 为数值时应为正数（px），当前值将导致容器高度为 0')
        }
        // attached 阶段 scroll-view 尚未布局：先以数值型 height 兜底，
        // ready 后再以真实度量校准（measure 红线：度量须在 ready 之后）
        this.setData({ viewportHeight: getViewportFallback(props) })
        this.buildViewState()
      },
      ready(this: LhVirtualListInstance) {
        void this.measureViewport()
      },
    },

    methods: {
      async measureViewport(this: LhVirtualListInstance) {
        const rect = await measureRect(this, `#${this.rootId}`)
        if (rect && rect.height > 0 && rect.height !== Number(this.data.viewportHeight)) {
          this.setData({ viewportHeight: rect.height })
          this.buildViewState()
        }
      },
      buildViewState(this: LhVirtualListInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhVirtualListProps
        const view = buildVirtualListView(
          props,
          Number(this.data.scrollTop) || 0,
          // 度量未完成 / 字符串 height 场景下回退数值 prop，避免 0 视口退化窗口
          Number(this.data.viewportHeight) || getViewportFallback(props),
        )
        this.setData({
          classes: getVirtualListClasses(),
          items: view.items,
          containerStyle: view.containerStyle,
          phantomStyle: view.phantomStyle,
          windowStyle: view.windowStyle,
          listAriaRole: getVirtualListAriaAttrs().role,
        })
      },
      onScroll(
        this: LhVirtualListInstance,
        event: { detail?: { scrollTop?: number } },
      ) {
        const scrollTop = event.detail?.scrollTop ?? 0
        if (scrollTop === Number(this.data.scrollTop)) return
        this.setData({ scrollTop }, () => this.buildViewState())
      },
      noop() {},
    },
  }
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhVirtualListOptions())
}
