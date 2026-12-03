/**
 * lh-ui · docsui 文档页：Checkbox 勾选框
 *
 * 文档数据（docs/checkbox-doc.ts）为九语言映射：onLoad 与语言变更订阅里，
 * 经 docs/i18n-doc 的解析器按当前语言取值后 setData（doc / docBlocks / dl）。
 */

import { lhPageBind, lhPageUnbind } from '../../../core/page'
import { lhGetLocale, lhI18nSubscribe } from '../../../core/i18n'
import { checkboxDoc } from '../../docs/checkbox-doc'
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
    /** 示例区文案（docs/demo 映射按当前语言解析） */
    dl: {} as Record<string, string>,
    agreed: false,
    optionA: true,
    optionB: false,
    /** 文档语言订阅退订函数 */
    _lhDocUnsub: null as (() => void) | null,
  },

  onLoad() {
    lhPageBind(this, {
      name: 'uiDemo.compCheckbox',
      groupLabel: 'uiDemo.groupForm',
      demo: 'uiDemo.demoSection',
      doc: 'uiDemo.docSection',
      copyCode: 'common.copyCode',
      back: 'common.back',
      backTitle: 'uiDemo.title',
      prevComp: 'uiDemo.prevComp',
      nextComp: 'uiDemo.nextComp',
    }, 'uiDemo.compCheckbox')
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
      ...lhDocSiblings('checkbox'),
      doc: {
        props: lhDocRows(checkboxDoc, 'props', locale),
        events: lhDocRows(checkboxDoc, 'events', locale),
        slots: lhDocRows(checkboxDoc, 'slots', locale),
      } as LhResolvedDoc,
      docBlocks: lhSplitMdChunks(lhDocIntro(checkboxDoc, locale)),
      dl: lhDocLabels(checkboxDoc, locale),
    })
  },

  onAgree(e: { detail: { checked: boolean } }) {
    this.setData({ agreed: e.detail.checked })
  },

  onOptionA(e: { detail: { checked: boolean } }) {
    this.setData({ optionA: e.detail.checked })
  },

  onOptionB(e: { detail: { checked: boolean } }) {
    this.setData({ optionB: e.detail.checked })
  },
})
