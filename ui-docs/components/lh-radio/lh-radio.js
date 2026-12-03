Component({
    properties: {
        value: { type: null, value: null },
        label: { type: String, value: '' },
        disabled: { type: Boolean, value: false },
        modelValue: { type: null, value: null },
        ariaLabel: { type: String, value: '' },
    },
    data: {
        selected: false,
    },
    observers: {
        'value, modelValue'() {
            this.setData({ selected: Object.is(this.data.modelValue, this.data.value) });
        },
    },
    lifetimes: {
        attached() {
            this.setData({ selected: Object.is(this.data.modelValue, this.data.value) });
        },
    },
    methods: {
        onTap() {
            if (this.data.disabled || this.data.selected)
                return;
            this.triggerEvent('change', { value: this.data.value });
        },
        noop() {
        },
    },
});
