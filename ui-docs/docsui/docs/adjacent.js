"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.adjacentNav = void 0;
exports.lhDocSiblings = lhDocSiblings;
const i18n_1 = require("../../../utils/i18n");
const lh_ui_catalog_1 = require("../../../utils/lh-ui-catalog");
function cap(s) {
    return s.charAt(0).toUpperCase() + s.slice(1);
}
function toSibling(c) {
    if (!c)
        return null;
    return { name: c.name, label: (0, i18n_1.lhT)(`uiDemo.comp${cap(c.name)}`), path: c.path };
}
function lhDocSiblings(name) {
    const idx = lh_ui_catalog_1.LH_UI_COMPONENTS.findIndex((c) => c.name === name);
    if (idx < 0)
        return { prevComp: null, nextComp: null };
    return {
        prevComp: toSibling(lh_ui_catalog_1.LH_UI_COMPONENTS[idx - 1]),
        nextComp: toSibling(lh_ui_catalog_1.LH_UI_COMPONENTS[idx + 1]),
    };
}
exports.adjacentNav = {
    onAdjTap(e) {
        const path = e.currentTarget.dataset.path || '';
        if (!path)
            return;
        wx.redirectTo({
            url: path,
            fail: () => {
                wx.navigateTo({ url: path });
            },
        });
    },
};
