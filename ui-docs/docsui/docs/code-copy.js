"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.codeCopy = void 0;
const i18n_1 = require("../../../utils/i18n");
exports.codeCopy = {
    onCopyCode(e) {
        const code = e.currentTarget.dataset.code || '';
        if (!code)
            return;
        wx.setClipboardData({
            data: code,
            success: () => wx.showToast({ title: (0, i18n_1.lhT)('common.copyDone'), icon: 'none', duration: 800 }),
        });
    },
};
