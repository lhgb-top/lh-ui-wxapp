"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const page_1 = require("../../../../utils/page");
const i18n_1 = require("../../../../utils/i18n");
const lh_ui_catalog_1 = require("../../../../utils/lh-ui-catalog");
Page({
    data: {
        t: {
            title: 'UI 组件库',
            subtitle: '自维护原生组件 · 示例与文档',
            intro: '库简介',
            quickStart: '快速上手',
            hostIntegration: '宿主集成',
            expandHint: '展开',
            collapseHint: '收起',
        },
        lhClass: 'lh-root',
        lhThemeClass: '',
        elderly: false,
        simplifyLayout: false,
        decorativeAnimation: true,
        groups: [],
        introDesc: '',
        steps: [],
        hostSteps: [],
        showIntro: true,
        openGroup: '',
        _groupFilter: '',
        _lhContentUnsub: null,
    },
    onLoad(options) {
        (0, page_1.lhPageBind)(this, {
            title: 'uiDemo.title',
            subtitle: 'uiDemo.subtitle',
            intro: 'uiDemo.intro',
            quickStart: 'uiDemo.quickStart',
            hostIntegration: 'uiDemo.hostIntegration',
            expandHint: 'uiDemo.expandHint',
            collapseHint: 'uiDemo.collapseHint',
        }, 'uiDemo.title');
        this.applyGroupOptions(options);
        this._lhContentUnsub = (0, i18n_1.lhI18nSubscribe)(() => {
            this.refreshGroups();
        });
    },
    onShow() {
        this.refreshGroups();
    },
    onUnload() {
        var _a;
        (_a = this._lhContentUnsub) === null || _a === void 0 ? void 0 : _a.call(this);
        this._lhContentUnsub = null;
        (0, page_1.lhPageUnbind)(this);
    },
    applyGroupOptions(options) {
        this._groupFilter = (options === null || options === void 0 ? void 0 : options.group) || '';
        this.refreshGroups();
    },
    refreshGroups() {
        const filter = this._groupFilter || undefined;
        const groups = this.buildGroups(filter);
        let openGroup = this.data.openGroup;
        if (filter && groups.length === 1) {
            openGroup = groups[0].key;
            wx.setNavigationBarTitle({ title: groups[0].label });
        }
        this.setData({
            groups,
            openGroup,
            showIntro: !filter,
            introDesc: (0, i18n_1.lhT)('uiDemo.introDesc', { count: lh_ui_catalog_1.LH_UI_COMPONENTS.length }),
            steps: (0, i18n_1.lhTm)('uiDemo.quickStartSteps'),
            hostSteps: (0, i18n_1.lhTm)('uiDemo.hostIntegrationSteps'),
        });
    },
    buildGroups(filter) {
        const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
        const sealOf = { basic: '基', form: '表', feedback: '馈' };
        const all = lh_ui_catalog_1.LH_UI_GROUPS.map((group) => ({
            key: group,
            label: (0, i18n_1.lhT)(`uiDemo.group${cap(group)}`),
            headLabel: '',
            sealChar: sealOf[group] || group.charAt(0).toUpperCase(),
            items: lh_ui_catalog_1.LH_UI_COMPONENTS.filter((c) => c.group === group).map((c) => ({
                name: c.name,
                label: (0, i18n_1.lhT)(`uiDemo.comp${cap(c.name)}`),
                path: c.path,
            })),
        }));
        const list = filter ? all.filter((g) => g.key === filter) : all;
        return list.map((g) => ({
            ...g,
            headLabel: `${g.label} · ${(0, i18n_1.lhT)('uiDemo.compCount', { count: g.items.length })}`,
        }));
    },
    onToggleGroup(e) {
        const { key } = e.currentTarget.dataset;
        this.setData({ openGroup: this.data.openGroup === key ? '' : key });
    },
    onEntry(e) {
        const path = e.currentTarget.dataset.path;
        if (path)
            wx.navigateTo({ url: path });
    },
});
