/**
 * wxapp demo 壳 · UI 组件库缓冲页（单 tab 落地页）
 *
 * 形态对齐风默 pages/docs/docs：主包 TabBar 页，先给目录与分区，
 * 点分区/全部组件再 navigateTo 进 docsui 分包详情。
 * 与风默版的差异：壳无宿主 i18n / TabBar 同步链路，直接用模块
 * core（lh-ui/components 与 lh-ui/core 在主包内，可安全 require——
 * 唯一分包是 lh-ui/docsui）；文案走模块自带 uiDemo.* 九语言词典。
 */

import { lhT } from '../../lh-ui/core/i18n'
import { LH_UI_COMPONENTS, LH_UI_GROUPS, lhUiGroupCount } from '../../lh-ui/core/catalog'

interface LhDocRegion {
  /** 分组键：docsui 首页 ?group 参数（all = 全部组件入口） */
  key: string
  /** 分组名 */
  label: string
  /** 组件数（0 表示「全部组件」入口，不渲染计数） */
  count: number
}

Page({
  data: {
    title: 'UI 组件库',
    subtitle: '自维护原生组件 · 目录与指南',
    directory: '组件目录',
    browseAll: '全部组件',
    regions: [] as LhDocRegion[],
  },

  onLoad() {
    this.buildContent()
  },

  buildContent() {
    const cap = (s: string): string => s.charAt(0).toUpperCase() + s.slice(1)
    this.setData({
      title: lhT('uiDemo.title'),
      subtitle: lhT('uiDemo.subtitle'),
      directory: lhT('uiDemo.intro'),
      browseAll: lhT('uiDemo.browseAll'),
      regions: [
        ...LH_UI_GROUPS.map((g) => ({
          key: g,
          label: lhT(`uiDemo.group${cap(g)}`),
          count: lhUiGroupCount(g),
        })),
        { key: 'all', label: lhT('uiDemo.browseAll'), count: 0 },
      ],
    })
  },

  /** 分区卡 / 全部组件 → docsui 分包首页（?group 过滤；all 不带参） */
  onRegion(e: WechatMiniprogram.TouchEvent) {
    const { key } = e.currentTarget.dataset as { key: string }
    const docsIndex = '/lh-ui/docsui/pages/index/index'
    const url = key === 'all' ? docsIndex : `${docsIndex}?group=${key}`
    wx.navigateTo({ url })
  },
})
