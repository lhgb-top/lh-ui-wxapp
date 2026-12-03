"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const page_1 = require("../../../../utils/page");
const i18n_1 = require("../../../../utils/i18n");
const empty_doc_1 = require("../../docs/empty-doc");
const i18n_doc_1 = require("../../docs/i18n-doc");
const split_1 = require("../../docs/split");
const code_copy_1 = require("../../docs/code-copy");
const adjacent_1 = require("../../docs/adjacent");
const anchors_1 = require("../../docs/anchors");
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
        actionCount: 0,
        _lhDocUnsub: null,
    },
    onLoad() {
        (0, page_1.lhPageBind)(this, {
            name: 'uiDemo.compEmpty',
            groupLabel: 'uiDemo.groupFeedback',
            demo: 'uiDemo.demoSection',
            doc: 'uiDemo.docSection',
            copyCode: 'common.copyCode',
            back: 'common.back',
            backTitle: 'uiDemo.title',
            prevComp: 'uiDemo.prevComp',
            nextComp: 'uiDemo.nextComp',
        }, 'uiDemo.compEmpty');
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
            ...(0, adjacent_1.lhDocSiblings)('empty'),
            doc: {
                props: (0, i18n_doc_1.lhDocRows)(empty_doc_1.emptyDoc, 'props', locale),
                events: (0, i18n_doc_1.lhDocRows)(empty_doc_1.emptyDoc, 'events', locale),
                slots: (0, i18n_doc_1.lhDocRows)(empty_doc_1.emptyDoc, 'slots', locale),
            },
            docBlocks: (0, split_1.lhSplitMdChunks)((0, i18n_doc_1.lhDocIntro)(empty_doc_1.emptyDoc, locale)),
            dl: (0, i18n_doc_1.lhDocLabels)(empty_doc_1.emptyDoc, locale),
        });
    },
    onAction() {
        this.setData({ actionCount: this.data.actionCount + 1 });
    },
});
