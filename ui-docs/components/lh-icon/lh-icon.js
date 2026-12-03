"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const icons_1 = require("../../../utils/icons");
const theme_1 = require("../../../utils/theme");
Component({
    properties: {
        name: { type: String, value: '' },
        tone: { type: String, value: 'ink' },
        size: { type: String, value: 'md' },
        ariaLabel: { type: String, value: '' },
    },
    data: {
        src: '',
        _lhIconUnsub: null,
    },
    lifetimes: {
        attached() {
            const data = this.data;
            data._lhIconUnsub = (0, theme_1.lhThemeSubscribe)((theme) => this.resolve(theme));
            this.resolve();
        },
        detached() {
            const data = this.data;
            if (data._lhIconUnsub) {
                data._lhIconUnsub();
                data._lhIconUnsub = null;
            }
        },
    },
    observers: {
        'name, tone'() {
            this.resolve();
        },
    },
    methods: {
        resolve(theme) {
            const { name, tone } = this.properties;
            if (!name) {
                this.setData({ src: '' });
                return;
            }
            const effective = (0, theme_1.lhEffectiveTheme)(theme !== null && theme !== void 0 ? theme : (0, theme_1.lhGetTheme)());
            this.setData({
                src: (0, icons_1.lhIconSrc)(name, tone, effective === 'dark' ? 'dark' : 'light'),
            });
        },
    },
});
