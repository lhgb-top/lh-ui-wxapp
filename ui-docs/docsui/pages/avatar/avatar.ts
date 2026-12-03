/**
 * lh-ui · docsui 文档页：Avatar 头像
 *
 * 文档数据（docs/avatar-doc.ts）为九语言映射：onLoad 与语言变更订阅里，
 * 经 docs/i18n-doc 的解析器按当前语言取值后 setData（doc / docBlocks / dl）。
 */

import { lhPageBind, lhPageUnbind } from '../../../core/page'
import { lhGetLocale, lhI18nSubscribe } from '../../../core/i18n'
import { avatarDoc } from '../../docs/avatar-doc'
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
    /** 故意用非法 src 触发失败回退 */
    badSrc: 'https://invalid.lhgb.top/nonexistent.png',
    /** 文档语言订阅退订函数 */
    _lhDocUnsub: null as (() => void) | null,
  },

  onLoad() {
    lhPageBind(this, {
      name: 'uiDemo.compAvatar',
      groupLabel: 'uiDemo.groupBasic',
      demo: 'uiDemo.demoSection',
      doc: 'uiDemo.docSection',
      copyCode: 'common.copyCode',
      back: 'common.back',
      backTitle: 'uiDemo.title',
      prevComp: 'uiDemo.prevComp',
      nextComp: 'uiDemo.nextComp',
    }, 'uiDemo.compAvatar')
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
      ...lhDocSiblings('avatar'),
      doc: {
        props: lhDocRows(avatarDoc, 'props', locale),
        events: lhDocRows(avatarDoc, 'events', locale),
        slots: lhDocRows(avatarDoc, 'slots', locale),
      } as LhResolvedDoc,
      docBlocks: lhSplitMdChunks(lhDocIntro(avatarDoc, locale)),
      dl: lhDocLabels(avatarDoc, locale),
    })
  },

  onError() {
    wx.showToast({ title: this.data.dl.avatarFailToast, icon: 'none' })
  },
})
