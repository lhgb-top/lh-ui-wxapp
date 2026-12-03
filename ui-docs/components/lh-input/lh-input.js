"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const i18n_1 = require("../../../utils/i18n");
Component({
    properties: {
        field: { type: String, value: '' },
        label: { type: String, value: '' },
        value: { type: String, value: '' },
        placeholder: { type: String, value: '' },
        type: { type: String, value: 'text' },
        password: { type: Boolean, value: false },
        clearable: { type: Boolean, value: false },
        disabled: { type: Boolean, value: false },
        maxlength: { type: Number, value: 140 },
        confirmType: { type: String, value: 'done' },
        suffixAction: { type: Boolean, value: false },
        suffixText: { type: String, value: '' },
        prefixIcon: { type: String, value: '' },
        stackNarrow: { type: Boolean, value: false },
        ariaLabel: { type: String, value: '' },
        t: { type: Object, value: {} },
    },
    data: {
        clearLabel: '',
    },
    lifetimes: {
        attached() {
            const apply = () => {
                this.setData({ clearLabel: (0, i18n_1.lhT)('common.clear') });
            };
            apply();
            this._lhUnsubLocale = (0, i18n_1.lhI18nSubscribe)(apply);
        },
        detached() {
            var _a;
            (_a = this._lhUnsubLocale) === null || _a === void 0 ? void 0 : _a.call(this);
            this._lhUnsubLocale = null;
        },
    },
    methods: {
        onInput(e) {
            const value = e.detail.value;
            this.triggerEvent('change', { field: this.data.field, value });
        },
        onConfirm(e) {
            this.triggerEvent('confirm', { field: this.data.field, value: e.detail.value });
        },
        onClear() {
            this.triggerEvent('change', { field: this.data.field, value: '' });
        },
        onSuffix() {
            this.triggerEvent('suffix');
        },
    },
});
