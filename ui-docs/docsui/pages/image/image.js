"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const page_1 = require("../../../../utils/page");
const i18n_1 = require("../../../../utils/i18n");
const image_doc_1 = require("../../docs/image-doc");
const i18n_doc_1 = require("../../docs/i18n-doc");
const split_1 = require("../../docs/split");
const code_copy_1 = require("../../docs/code-copy");
const adjacent_1 = require("../../docs/adjacent");
const anchors_1 = require("../../docs/anchors");
const DEMO_COVER = 'https://picsum.photos/seed/fengmo/640/360';
Page({
    ...code_copy_1.codeCopy,
    ...adjacent_1.adjacentNav,
    ...anchors_1.anchorsMixin,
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
        prevComp: null,
        nextComp: null,
        tocFixed: false,
        tocActive: 'demo',
        doc: {},
        docBlocks: [],
        dl: {},
        cover: DEMO_COVER,
        gallery: [DEMO_COVER, 'https://picsum.photos/seed/fengmo2/640/360'],
        badSrc: 'https://invalid.lhgb.top/nonexistent.png',
        clickCount: 0,
        _lhDocUnsub: null,
    },
    onLoad() {
        (0, page_1.lhPageBind)(this, {
            name: 'uiDemo.compImage',
            groupLabel: 'uiDemo.groupBasic',
            demo: 'uiDemo.demoSection',
            doc: 'uiDemo.docSection',
            copyCode: 'common.copyCode',
            back: 'common.back',
            backTitle: 'uiDemo.title',
            prevComp: 'uiDemo.prevComp',
            nextComp: 'uiDemo.nextComp',
        }, 'uiDemo.compImage');
        this.renderDoc();
        this._lhDocUnsub = (0, i18n_1.lhI18nSubscribe)(() => {
            this.renderDoc();
        });
    },
    onUnload() {
        var _a;
        (_a = this._lhDocUnsub) === null || _a === void 0 ? void 0 : _a.call(this);
        this._lhDocUnsub = null;
        (0, page_1.lhPageUnbind)(this);
    },
    renderDoc() {
        const locale = (0, i18n_1.lhGetLocale)();
        this.setData({
            ...(0, adjacent_1.lhDocSiblings)('image'),
            doc: {
                props: (0, i18n_doc_1.lhDocRows)(image_doc_1.imageDoc, 'props', locale),
                events: (0, i18n_doc_1.lhDocRows)(image_doc_1.imageDoc, 'events', locale),
                slots: (0, i18n_doc_1.lhDocRows)(image_doc_1.imageDoc, 'slots', locale),
            },
            docBlocks: (0, split_1.lhSplitMdChunks)((0, i18n_doc_1.lhDocIntro)(image_doc_1.imageDoc, locale)),
            dl: (0, i18n_doc_1.lhDocLabels)(image_doc_1.imageDoc, locale),
        });
    },
    onClick() {
        this.setData({ clickCount: this.data.clickCount + 1 });
    },
    onError() {
        wx.showToast({ title: this.data.dl.imageFailToast, icon: 'none' });
    },
});
