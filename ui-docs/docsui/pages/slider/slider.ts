/**
 * lh-ui · docsui 文档页：Slider 滑动条
 *
 * 文档数据（docs/slider-doc.ts）为九语言映射：onLoad 与语言变更订阅里，
 * 经 docs/i18n-doc 的解析器按当前语言取值后 setData（doc / docBlocks / dl）。
 * 示例交互：dragging/change 两路事件的受控回写与实时回显。
 */

import { lhPageBind, lhPageUnbind } from '../../../core/page'
import { lhGetLocale, lhI18nSubscribe } from '../../../core/i18n'
import { sliderDoc } from '../../docs/slider-doc'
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
    prevComp: null as LhDocSibling | null,
    nextComp: null as LhDocSibling | null,
    tocFixed: false,
    tocActive: 'demo',
    doc: {} as LhResolvedDoc,
    docBlocks: [] as LhMdChunk[],
    dl: {} as Record<string, string>,
    /** 示例受控值 */
    basic: 30,
    stepped: 40,
    /** 拖动实时回显（dragging 事件不回写受控值，松手才提交） */
    liveValue: 40,
    /** 刻度示例（数字标签语言中立） */
    sliderMarks: [
      { value: 0, label: '0' },
      { value: 50, label: '50' },
      { value: 100, label: '100' },
    ],
    _lhDocUnsub: null as (() => void) | null,
  },

  onLoad() {
    lhPageBind(this, {
      name: 'uiDemo.compSlider',
      groupLabel: 'uiDemo.groupForm',
      demo: 'uiDemo.demoSection',
      doc: 'uiDemo.docSection',
      copyCode: 'common.copyCode',
      back: 'common.back',
      backTitle: 'uiDemo.title',
      prevComp: 'uiDemo.prevComp',
      nextComp: 'uiDemo.nextComp',
    }, 'uiDemo.compSlider')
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

  /** 按当前语言解析文档数据（doc / docBlocks / dl） */
  renderDoc(): void {
    const locale = lhGetLocale()
    this.setData({
      ...lhDocSiblings('slider'),
      doc: {
        props: lhDocRows(sliderDoc, 'props', locale),
        events: lhDocRows(sliderDoc, 'events', locale),
      } as LhResolvedDoc,
      docBlocks: lhSplitMdChunks(lhDocIntro(sliderDoc, locale)),
      dl: lhDocLabels(sliderDoc, locale),
    })
  },

  /** 基础示例：松手提交受控回写 */
  onBasicChange(e: WechatMiniprogram.CustomEvent) {
    this.setData({ basic: e.detail.value as number })
  },

  /** 步进示例：dragging 实时回显 + change 提交 */
  onSteppedDragging(e: WechatMiniprogram.CustomEvent) {
    this.setData({ liveValue: e.detail.value as number })
  },

  onSteppedChange(e: WechatMiniprogram.CustomEvent) {
    const value = e.detail.value as number
    this.setData({ stepped: value, liveValue: value })
  },
})
