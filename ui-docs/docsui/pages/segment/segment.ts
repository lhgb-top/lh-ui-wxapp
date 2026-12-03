/**
 * lh-ui · docsui 文档页：Segment 分段器
 *
 * 示例交互：主题切换受控演示（onThemeChange 写回 active，回显当前激活项）。
 */

import { lhPageBind, lhPageUnbind } from '../../../core/page'
import { lhGetLocale, lhI18nSubscribe } from '../../../core/i18n'
import { segmentDoc } from '../../docs/segment-doc'
import { lhDocIntro, lhDocRows, lhDocLabels } from '../../docs/i18n-doc'
import type { LhResolvedDoc } from '../../docs/types'
import { lhSplitMdChunks, type LhMdChunk } from '../../docs/split'
import { codeCopy } from '../../docs/code-copy'
import { lhDocSiblings, adjacentNav, type LhDocSibling } from '../../docs/adjacent'
import { anchorsMixin } from '../../docs/anchors'

Page({
  ...codeCopy,
  ...adjacentNav,
  ...anchorsMixin,
  data: {
    t: {
      demo: '示例',
      doc: '文档',
      copyCode: '复制代码',
      prevComp: '上一个组件',
      nextComp: '下一个组件',
    },
    lhClass: 'lh-root',
    lhLangClass: 'lh-lang-zh',
    lhThemeClass: '',
    elderly: false,
    simplifyLayout: false,
    decorativeAnimation: true,
    /** 相邻组件（清单顺序派生，首/尾一侧为 null） */
    prevComp: null as LhDocSibling | null,
    nextComp: null as LhDocSibling | null,
    /** 目录条吸附态 / 当前高亮节（docs/anchors.ts 维护） */
    tocFixed: false,
    tocActive: 'demo',
    doc: {} as LhResolvedDoc,
    docBlocks: [] as LhMdChunk[],
    dl: {} as Record<string, string>,
    /** 主题切换段：label 随语言重算（renderDoc 内同步），value 固定 */
    themeItems: [] as Array<{ label: string; value: string }>,
    themeActive: 'paper',
    themeEcho: '',
    /** 时间范围段：固定 label 演示（尺寸/状态面板用） */
    rangeItems: [] as Array<{ label: string; value: string }>,
    _lhDocUnsub: null as (() => void) | null,
  },

  onLoad() {
    lhPageBind(this, {
      name: 'uiDemo.compSegment',
      groupLabel: 'uiDemo.groupForm',
      demo: 'uiDemo.demoSection',
      doc: 'uiDemo.docSection',
      copyCode: 'common.copyCode',
      back: 'common.back',
      backTitle: 'uiDemo.title',
      prevComp: 'uiDemo.prevComp',
      nextComp: 'uiDemo.nextComp',
    }, 'uiDemo.compSegment')
    this.renderDoc()
    this._lhDocUnsub = lhI18nSubscribe(() => {
      this.renderDoc()
    })
  },

  onUnload() {
    this._lhDocUnsub?.()
    this._lhDocUnsub = null
    lhPageUnbind(this)
  },

  onThemeChange(e: WechatMiniprogram.CustomEvent) {
    const active = (e.detail as { active: string }).active
    const item = this.data.themeItems.find((i) => i.value === active)
    this.setData({ themeActive: active, themeEcho: item ? item.label : '' })
  },

  /** 按当前语言解析文档数据（doc / docBlocks / dl），并同步段的 label */
  renderDoc(): void {
    const locale = lhGetLocale()
    const dl = lhDocLabels(segmentDoc, locale)
    const themeItems = [
      { label: dl.paper ?? 'Paper', value: 'paper' },
      { label: dl.ink ?? 'Ink', value: 'ink' },
      { label: dl.auto ?? 'Auto', value: 'auto' },
    ]
    const rangeItems = [
      { label: dl.rangeWeek ?? 'Week', value: 'week' },
      { label: dl.rangeMonth ?? 'Month', value: 'month' },
      { label: dl.rangeYear ?? 'Year', value: 'year' },
    ]
    const active = this.data.themeActive
    const activeItem = themeItems.find((i) => i.value === active)
    this.setData({
      ...lhDocSiblings('segment'),
      doc: {
        props: lhDocRows(segmentDoc, 'props', locale),
        events: lhDocRows(segmentDoc, 'events', locale),
        slots: lhDocRows(segmentDoc, 'slots', locale),
      } as LhResolvedDoc,
      docBlocks: lhSplitMdChunks(lhDocIntro(segmentDoc, locale)),
      dl,
      themeItems,
      rangeItems,
      themeEcho: activeItem ? activeItem.label : '',
    })
  },
})
