"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const page_1 = require("../../../../utils/page");
const i18n_1 = require("../../../../utils/i18n");
const segment_doc_1 = require("../../docs/segment-doc");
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
        themeItems: [],
        themeActive: 'paper',
        themeEcho: '',
        rangeItems: [],
        _lhDocUnsub: null,
    },
    onLoad() {
        (0, page_1.lhPageBind)(this, {
            name: 'uiDemo.compSegment',
            groupLabel: 'uiDemo.groupForm',
            demo: 'uiDemo.demoSection',
            doc: 'uiDemo.docSection',
            copyCode: 'common.copyCode',
            back: 'common.back',
            backTitle: 'uiDemo.title',
            prevComp: 'uiDemo.prevComp',
            nextComp: 'uiDemo.nextComp',
        }, 'uiDemo.compSegment');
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
    onThemeChange(e) {
        const active = e.detail.active;
        const item = this.data.themeItems.find((i) => i.value === active);
        this.setData({ themeActive: active, themeEcho: item ? item.label : '' });
    },
    renderDoc() {
        var _a, _b, _c, _d, _e, _f;
        const locale = (0, i18n_1.lhGetLocale)();
        const dl = (0, i18n_doc_1.lhDocLabels)(segment_doc_1.segmentDoc, locale);
        const themeItems = [
            { label: (_a = dl.paper) !== null && _a !== void 0 ? _a : 'Paper', value: 'paper' },
            { label: (_b = dl.ink) !== null && _b !== void 0 ? _b : 'Ink', value: 'ink' },
            { label: (_c = dl.auto) !== null && _c !== void 0 ? _c : 'Auto', value: 'auto' },
        ];
        const rangeItems = [
            { label: (_d = dl.rangeWeek) !== null && _d !== void 0 ? _d : 'Week', value: 'week' },
            { label: (_e = dl.rangeMonth) !== null && _e !== void 0 ? _e : 'Month', value: 'month' },
            { label: (_f = dl.rangeYear) !== null && _f !== void 0 ? _f : 'Year', value: 'year' },
        ];
        const active = this.data.themeActive;
        const activeItem = themeItems.find((i) => i.value === active);
        this.setData({
            ...(0, adjacent_1.lhDocSiblings)('segment'),
            doc: {
                props: (0, i18n_doc_1.lhDocRows)(segment_doc_1.segmentDoc, 'props', locale),
                events: (0, i18n_doc_1.lhDocRows)(segment_doc_1.segmentDoc, 'events', locale),
                slots: (0, i18n_doc_1.lhDocRows)(segment_doc_1.segmentDoc, 'slots', locale),
            },
            docBlocks: (0, split_1.lhSplitMdChunks)((0, i18n_doc_1.lhDocIntro)(segment_doc_1.segmentDoc, locale)),
            dl,
            themeItems,
            rangeItems,
            themeEcho: activeItem ? activeItem.label : '',
        });
    },
});
