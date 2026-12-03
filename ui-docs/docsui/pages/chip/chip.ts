/**
 * lh-ui · docsui 文档页：Chip 筛选芯片
 *
 * 示例交互：体裁筛选行受控演示（onChipChange 写回 checked，回显当前选中）。
 */

import { lhPageBind, lhPageUnbind } from '../../../core/page'
import { lhGetLocale, lhI18nSubscribe } from '../../../core/i18n'
import { chipDoc } from '../../docs/chip-doc'
import { lhDocIntro, lhDocRows, lhDocLabels } from '../../docs/i18n-doc'
import type { LhResolvedDoc } from '../../docs/types'
import { lhSplitMdChunks, type LhMdChunk } from '../../docs/split'
import { codeCopy } from '../../docs/code-copy'
import { lhDocSiblings, adjacentNav, type LhDocSibling } from '../../docs/adjacent'
import { anchorsMixin } from '../../docs/anchors'

/** 受控选中态的键集合（与 dl 文案键同源，单选演示用） */
type LhChipKey = 'essay' | 'novel' | 'poetry' | 'prose'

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
    /** 受控选中态：与 dl 文案键同源，单选演示（互斥筛选） */
    chipChecked: { essay: true, novel: false, poetry: false, prose: false } as Record<LhChipKey, boolean>,
    chipEcho: '',
    _lhDocUnsub: null as (() => void) | null,
  },

  onLoad() {
    lhPageBind(this, {
      name: 'uiDemo.compChip',
      groupLabel: 'uiDemo.groupForm',
      demo: 'uiDemo.demoSection',
      doc: 'uiDemo.docSection',
      copyCode: 'common.copyCode',
      back: 'common.back',
      backTitle: 'uiDemo.title',
      prevComp: 'uiDemo.prevComp',
      nextComp: 'uiDemo.nextComp',
    }, 'uiDemo.compChip')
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

  /** 受控切换：写回 checked，互斥场景下只保留最后一项 */
  onChipChange(e: WechatMiniprogram.CustomEvent) {
    const { checked } = e.detail as { checked: boolean }
    const key = (e.currentTarget.dataset as { key: string }).key as LhChipKey
    if (!key) return
    const chipChecked: Record<LhChipKey, boolean> = { essay: false, novel: false, poetry: false, prose: false }
    chipChecked[key] = checked
    this.setData({ chipChecked, chipEcho: checked ? this.data.dl[key] : '' })
  },

  /** 按当前语言解析文档数据（doc / docBlocks / dl），并同步受控回显文案 */
  renderDoc(): void {
    const locale = lhGetLocale()
    const dl = lhDocLabels(chipDoc, locale)
    const checkedKey = (Object.keys(this.data.chipChecked) as LhChipKey[])
      .find((k) => this.data.chipChecked[k])
    this.setData({
      ...lhDocSiblings('chip'),
      doc: {
        props: lhDocRows(chipDoc, 'props', locale),
        events: lhDocRows(chipDoc, 'events', locale),
        slots: lhDocRows(chipDoc, 'slots', locale),
      } as LhResolvedDoc,
      docBlocks: lhSplitMdChunks(lhDocIntro(chipDoc, locale)),
      dl,
      chipEcho: checkedKey ? dl[checkedKey] ?? '' : '',
    })
  },
})

