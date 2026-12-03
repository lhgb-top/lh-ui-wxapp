Component({
    properties: {
        type: { type: String, value: 'danger' },
        value: { type: null, value: '' },
        max: { type: Number, value: 99 },
        isDot: { type: Boolean, value: false },
        hidden: { type: Boolean, value: false },
        showZero: { type: Boolean, value: false },
        content: { type: String, value: '' },
    },
    data: {
        displayValue: '',
        isHidden: false,
    },
    observers: {
        'type, value, max, isDot, hidden, showZero, content'() {
            this.computeView();
        },
    },
    lifetimes: {
        attached() {
            this.computeView();
        },
    },
    methods: {
        computeView() {
            const { content, value, max, hidden, showZero, isDot } = this.properties;
            const isZero = typeof value === 'number' && value === 0;
            this.setData({
                displayValue: content || (typeof value === 'number' && max > 0 && value > max ? `${max}+` : String(value)),
                isHidden: hidden || (isZero && !showZero && !isDot),
            });
        },
    },
});
