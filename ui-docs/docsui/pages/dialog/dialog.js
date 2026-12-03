"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const page_1 = require("../../../../utils/page");
const i18n_1 = require("../../../../utils/i18n");
const dialog_doc_1 = require("../../docs/dialog-doc");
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
        visible: false,
        bottomVisible: false,
        noTitleVisible: false,
        lastCloseKey: 'none',
        _lhDocUnsub: null,
    },
    onLoad() {
        (0, page_1.lhPageBind)(this, {
            name: 'uiDemo.compDialog',
            groupLabel: 'uiDemo.groupFeedback',
            demo: 'uiDemo.demoSection',
            doc: 'uiDemo.docSection',
            copyCode: 'common.copyCode',
            back: 'common.back',
            backTitle: 'uiDemo.title',
            prevComp: 'uiDemo.prevComp',
            nextComp: 'uiDemo.nextComp',
        }, 'uiDemo.compDialog');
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
            ...(0, adjacent_1.lhDocSiblings)('dialog'),
            doc: {
                props: (0, i18n_doc_1.lhDocRows)(dialog_doc_1.dialogDoc, 'props', locale),
                events: (0, i18n_doc_1.lhDocRows)(dialog_doc_1.dialogDoc, 'events', locale),
                slots: (0, i18n_doc_1.lhDocRows)(dialog_doc_1.dialogDoc, 'slots', locale),
            },
            docBlocks: (0, split_1.lhSplitMdChunks)((0, i18n_doc_1.lhDocIntro)(dialog_doc_1.dialogDoc, locale)),
            dl: (0, i18n_doc_1.lhDocLabels)(dialog_doc_1.dialogDoc, locale),
        });
    },
    open() {
        this.setData({ visible: true });
    },
    openBottom() {
        this.setData({ bottomVisible: true });
    },
    openNoTitle() {
        this.setData({ noTitleVisible: true });
    },
    onClose(e) {
        this.setData({ visible: false, lastCloseKey: e.detail.reason });
    },
    onBottomClose(e) {
        this.setData({ bottomVisible: false, lastCloseKey: e.detail.reason });
    },
    onNoTitleClose(e) {
        this.setData({ noTitleVisible: false, lastCloseKey: e.detail.reason });
    },
    onConfirm() {
        this.setData({ visible: false, lastCloseKey: 'confirmEcho' });
    },
    onCancel() {
        this.setData({ visible: false, bottomVisible: false, lastCloseKey: 'cancelEcho' });
    },
});
