/**
 * lh-index-bar —— 微信小程序原生 IndexBar 组件（新组件族批次 1 收尾件）
 *
 * scroll-view 锚点定位形态（不手写滚动）：scroll-into-view 驱动侧栏点击 /
 * 触摸定位，bindscroll 驱动 scroll-spy 激活换算；锚点度量经
 * createSelectorQuery（组件作用域）。平台差异见 types.ts 头注释。
 */
import type { WxComponentOptions, WxComponentInstance } from '../../types/wx'
import {
  anchorIdOf,
  buildIndexItems,
  createLhIndexBarViewState,
  type LhIndexBarViewState,
} from './logic'
import type { LhIndexBarProps } from './logic'
import { normalizePropsKeys } from '../../utils/props'
import { hitIndexBar, normalizeIndexList, resolveActiveIndex } from '@lh-ui/share/lib/core/index-bar/logic'

/** 锚点度量结果项（fields 回调形态） */
interface LhAnchorFields {
  top: number
  dataset?: { index?: string }
}

/** 组件实例（追加本组件自定义字段与方法） */
interface LhIndexBarInstance extends WxComponentInstance {
  active: string
  sidebarRect: { top: number; height: number } | null
  readProps(): LhIndexBarProps
  refresh(): void
  onScroll(event: { detail: { scrollTop: number } }): void
  onSelectIndex(event: { currentTarget: { dataset: { index: string } } }): void
  measureAndSync(scrollTop: number): void
  onTouchStart(event: { touches: Array<{ clientY: number }> }): void
  onTouchMove(event: { touches: Array<{ clientY: number }> }): void
  onTouchEnd(): void
  hitFromTouch(clientY: number): string | null
  scrollToIndex(key: string): void
  readPropsList(): string[]
}

export function createLhIndexBarOptions(): WxComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      'index-list': { type: null, value: null },
      sticky: { type: Boolean, value: true },
      'sticky-offset-top': { type: null, value: 0 },
      'highlight-color': { type: String, value: '' },
      'aria-label': { type: String, value: '' },
    },

    data: {
      classes: [] as string[],
      ariaLabel: '',
      sidebarVisible: false,
      indexItems: [] as unknown[],
      scrollIntoView: '',
      toastVisible: false,
      toastIndex: '',
    },

    lifetimes: {
      attached(this: LhIndexBarInstance) {
        this.active = ''
        this.sidebarRect = null
        this.refresh()
      },
    },

    observers: {
      'index-list, sticky, sticky-offset-top, highlight-color, aria-label': function (
        this: LhIndexBarInstance,
      ) {
        this.refresh()
      },
    },

    methods: {
      readProps(this: LhIndexBarInstance): LhIndexBarProps {
        return normalizePropsKeys(this.properties) as unknown as LhIndexBarProps
      },

      refresh(this: LhIndexBarInstance): void {
        const props = this.readProps()
        const view: LhIndexBarViewState = createLhIndexBarViewState(props, this.active)
        this.setData(view)
      },

      /** scroll-view bindscroll：换算激活分组（锚点度量异步） */
      onScroll(this: LhIndexBarInstance, event: { detail: { scrollTop: number } }): void {
        this.measureAndSync(event.detail.scrollTop)
      },

      /** 度量锚点偏移并同步激活索引（锚点 / 内容区 rect 换算，一次 exec 串行回调） */
      measureAndSync(this: LhIndexBarInstance, scrollTop: number): void {
        const props = this.readProps()
        let anchors: LhAnchorFields[] = []
        const query = this.createSelectorQuery() as WxSelectorQuery
        query
          .selectAll('.lh-index-bar__anchor')
          .fields({ rect: true, dataset: true }, (resList) => {
            anchors = (resList ?? []) as unknown as LhAnchorFields[]
          })
        query.select('.lh-index-bar__content').boundingClientRect((rect) => {
          const contentTop = (rect as WxRect | null)?.top ?? 0
          const groups = anchors
            .map((a) => ({
              index: a.dataset?.index ?? '',
              // 视口相对 rect 换算回内容相对偏移：anchorTop - contentTop + scrollTop
              offset: a.top - contentTop + scrollTop,
            }))
            .filter((g) => g.index !== '')
            .sort((a, b) => a.offset - b.offset)
          const next = resolveActiveIndex(groups, scrollTop, props.stickyOffsetTop ?? 0)
          if (next !== this.active) {
            this.active = next
            this.setData({ indexItems: buildIndexItems(props, this.readPropsList(), next) })
          }
        })
        query.exec()
      },

      /** 侧栏索引项点击：定位锚点 + 触发 select */
      onSelectIndex(
        this: LhIndexBarInstance,
        event: { currentTarget: { dataset: { index: string } } },
      ): void {
        const key = event.currentTarget.dataset.index
        this.scrollToIndex(key)
        this.triggerEvent('select', { index: key })
      },

      /** 触摸侧栏：start 度量几何 + 命中，move 连续换算，end 隐藏提示 */
      onTouchStart(this: LhIndexBarInstance, event: { touches: Array<{ clientY: number }> }): void {
        const hit = this.hitFromTouch(event.touches[0]?.clientY ?? 0)
        if (hit === null) return
        this.setData({ toastVisible: true, toastIndex: hit })
        this.scrollToIndex(hit)
        this.triggerEvent('select', { index: hit })
      },

      onTouchMove(this: LhIndexBarInstance, event: { touches: Array<{ clientY: number }> }): void {
        const hit = this.hitFromTouch(event.touches[0]?.clientY ?? 0)
        if (hit === null || hit === this.active || hit === (this.data.toastIndex as string)) return
        this.setData({ toastIndex: hit })
        this.scrollToIndex(hit)
        this.triggerEvent('select', { index: hit })
      },

      onTouchEnd(this: LhIndexBarInstance): void {
        this.setData({ toastVisible: false })
      },

      /** 触摸换算（start 时度量侧栏几何并缓存） */
      hitFromTouch(this: LhIndexBarInstance, clientY: number): string | null {
        const list = this.readPropsList()
        const cached = this.sidebarRect
        if (cached) {
          return hitIndexBar(list, clientY, cached)
        }
        const query = this.createSelectorQuery() as WxSelectorQuery
        query
          .select('.lh-index-bar__sidebar')
          .boundingClientRect((rect) => {
            const r = (rect ?? null) as { top?: number; height?: number } | null
            if (!r || (r.height ?? 0) <= 0) return
            this.sidebarRect = { top: r.top ?? 0, height: r.height ?? 0 }
            const hit = hitIndexBar(
              this.readPropsList(),
              clientY,
              this.sidebarRect,
            )
            if (hit === null) return
            this.setData({ toastVisible: true, toastIndex: hit })
            this.scrollToIndex(hit)
            this.triggerEvent('select', { index: hit })
          })
          .exec()
        return null
      },

      /** 定位锚点：scroll-into-view 入参 + 激活态同步 */
      scrollToIndex(this: LhIndexBarInstance, key: string): void {
        this.active = key
        this.setData({
          scrollIntoView: anchorIdOf(key),
          indexItems: buildIndexItems(this.readProps(), this.readPropsList(), key),
        })
      },

      /** 当前索引表（normalize 后的 list） */
      readPropsList(this: LhIndexBarInstance): string[] {
        const props = this.readProps()
        return normalizeIndexList(props.indexList ?? undefined)
      },
    },
  }
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhIndexBarOptions())
}
