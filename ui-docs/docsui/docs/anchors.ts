/**
 * lh-ui · docsui：页面内目录锚点（20 个组件文档页共享）
 *
 * 解决「长文档页找不到 Props」：页头下方一排锚点（示例 / 文档 / Props / Events / Slots），
 * 点击直达，滚动时高亮当前所在节。
 *
 * 两个刻意的技术选择：
 *
 * ① 不用 position: sticky 做吸附。本模块统一规避 sticky（真机 WebView 在页面滚动与
 *    scroll-view 内的表现不一致，折叠屏/分屏更不可靠，见 ui-demo.wxss 文件头 ①）。
 *    改为「JS 判断 + 内层 fixed」：外层保持固定高度占在文档流里，内层滚过才切 fixed，
 *    所以吸附瞬间滚动位置不跳，也不会把下方内容顶动。
 *
 * ② 不用 scroll-view + scroll-into-view。那要求把整页内容塞进一个定高 scroll-view，
 *    页面级滚动会被替换掉（返回顶部、onPageScroll、下拉刷新全部要重做，且长内容
 *    渲染性能变差）。这里用 wx.pageScrollTo 直接滚页面，零结构改动。
 *
 * 页面接入（三处）：
 *   data 里声明 tocFixed / tocActive（mixin 不能合并 data）；
 *   Page 对象 `...anchorsMixin` 展开；
 *   renderDoc() 末尾调 this.measureToc()（内容或语言变化后高度变了，必须重测）。
 */

/** 锚点元素 id（与 partials/toc.wxml 的 data-id、各节根节点 id 一一对应） */
export const LH_TOC_IDS = ['sec-demo', 'sec-doc', 'sec-props', 'sec-events', 'sec-slots'] as const

interface LhTocPoint {
  /** 高亮用的短键：demo / doc / props / events / slots */
  key: string
  /** 元素在文档坐标系里的顶边位置（px） */
  top: number
}

/** mixin 方法内 this 的最小契约（小程序 Page 无 mixin，只能显式标注） */
export interface LhTocHost {
  data: {
    tocFixed: boolean
    tocActive: string
  }
  setData: (data: Record<string, unknown>) => void
  measureToc: () => void
  /** 下一个时间片再量（setData 之后布局才更新，同步量会拿到旧高度） */
  scheduleToc: () => void
  /** 目录条自身的文档坐标与高度（吸附阈值 / 跳转避让用） */
  _tocTop?: number
  _tocH?: number
  _tocPoints?: LhTocPoint[]
}

export const anchorsMixin = {
  /**
   * 首屏渲染完成后再量：文档区含 rich-text 与代码块，同步阶段高度还不稳定。
   * nextTick 保证在本次渲染提交后执行（基础库 2.2.3+）。
   */
  onReady(this: LhTocHost) {
    this.scheduleToc()
  },

  /**
   * 回到本页时重测：语言切换在「设置」页完成，返回时各节高度已因语言变化而改变，
   * 不重测会按旧坐标跳错位置。这里比逐页在 renderDoc 里注入更省事，也更准
   * （renderDoc 在 onLoad 阶段跑，rich-text 与代码块还没渲染完）。
   */
  onShow(this: LhTocHost) {
    this.scheduleToc()
  },

  /**
   * 滚动时维护「是否吸附」与「当前节高亮」。
   * 只在值真正变化时 setData —— 这个回调每次滚动都触发，不能无脑写 data。
   */
  onPageScroll(this: LhTocHost, e: WechatMiniprogram.Page.IPageScrollOption) {
    // 首次滚动兜底：若 onReady 那次量到的高度偏小（图片/字体晚到），这里补一次
    if (!this._tocPoints || !this._tocPoints.length) {
      this.measureToc()
      return
    }
    const st = e.scrollTop
    const h = this._tocH || 0
    const fixed = st >= (this._tocTop || 0)
    // 当前节 = 最后一个已经滚到视口顶部（让开吸附条高度）的锚点。
    // 初值取第一个锚点：滚回页面顶部时首节的 top 还在下方、条件不成立，
    // 若从空串起算，高亮会停在离开时的那一节不回来。
    let active = this._tocPoints[0] ? this._tocPoints[0].key : ''
    for (const p of this._tocPoints) {
      if (st + h + 8 >= p.top) active = p.key
    }
    if (fixed !== this.data.tocFixed || (active && active !== this.data.tocActive)) {
      this.setData({ tocFixed: fixed, tocActive: active || this.data.tocActive })
    }
  },

  /** 点锚点：滚到目标节，并让开吸附条的高度，否则标题会被压在吸附条下面 */
  onAnchorTap(this: LhTocHost, e: WechatMiniprogram.TouchEvent) {
    const id = (e.currentTarget.dataset as { id?: string }).id || ''
    if (!id) return
    const q = wx.createSelectorQuery()
    q.select('#' + id).boundingClientRect()
    q.selectViewport().scrollOffset()
    q.exec((res) => {
      const rect = res[0] as WechatMiniprogram.BoundingClientRectCallbackResult | null
      const vp = res[1] as WechatMiniprogram.ScrollOffsetCallbackResult | null
      if (!rect || !vp) return
      // 吸附条高度 + 一点呼吸；未吸附时（还在页头附近）只需小避让
      const offset = (this.data.tocFixed ? (this._tocH || 0) : 0) + 12
      wx.pageScrollTo({ scrollTop: Math.max(0, rect.top + vp.scrollTop - offset), duration: 280 })
    })
  },

  /** setData 之后的统一入口：等下一次渲染提交再量 */
  scheduleToc(this: LhTocHost) {
    wx.nextTick(() => this.measureToc())
  },

  /**
   * 量一次所有锚点的文档坐标 + 目录条自身位置。
   * 一次 query 批量取（exec 回调里 res 顺序与 select 顺序一致），避免多次往返。
   * 不存在的锚点（该组件没有 Slots 等）返回 null，直接跳过。
   */  measureToc(this: LhTocHost) {
    const q = wx.createSelectorQuery()
    for (const id of LH_TOC_IDS) q.select('#' + id).boundingClientRect()
    q.select('#sec-toc').boundingClientRect()
    q.selectViewport().scrollOffset()
    q.exec((res) => {
      const tail = res.length
      const tocRect = res[tail - 2] as WechatMiniprogram.BoundingClientRectCallbackResult | null
      const vp = res[tail - 1] as WechatMiniprogram.ScrollOffsetCallbackResult | null
      if (!vp) return
      const points: LhTocPoint[] = []
      LH_TOC_IDS.forEach((id, i) => {
        const r = res[i] as WechatMiniprogram.BoundingClientRectCallbackResult | null
        if (r) points.push({ key: id.slice(4), top: r.top + vp.scrollTop })
      })
      this._tocPoints = points
      this._tocTop = tocRect ? tocRect.top + vp.scrollTop : 0
      this._tocH = tocRect ? tocRect.height : 0
    })
  },
}
