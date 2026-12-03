"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const i18n_1 = require("../../../utils/i18n");
Component({
    properties: {
        text: { type: String, value: '' },
        description: { type: String, value: '' },
        actionText: { type: String, value: '' },
        sealChar: { type: String, value: '' },
    },
    lifetimes: {
        attached() {
            const patch = {};
            if (!this.data.text)
                patch.text = (0, i18n_1.lhT)('common.empty');
            if (!this.data.sealChar) {
                patch.sealChar = (0, i18n_1.lhGetLocale)().startsWith('zh') ? '空' : '·';
            }
            if (Object.keys(patch).length)
                this.setData(patch);
        },
    },
    methods: {
        onAction() {
            this.triggerEvent('action');
        },
    },
});
