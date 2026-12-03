Component({
    properties: {
        percent: { type: Number, value: 0 },
        showText: { type: Boolean, value: false },
        size: { type: String, value: 'md' },
        tone: { type: String, value: 'gradient' },
        decorative: { type: Boolean, value: false },
    },
    data: {
        clamped: 0,
    },
    observers: {
        percent(v) {
            const n = Number.isFinite(v) ? v : 0;
            this.setData({ clamped: Math.max(0, Math.min(100, n)) });
        },
    },
    lifetimes: {
        attached() {
            const n = Number.isFinite(this.data.percent) ? this.data.percent : 0;
            this.setData({ clamped: Math.max(0, Math.min(100, n)) });
        },
    },
});
