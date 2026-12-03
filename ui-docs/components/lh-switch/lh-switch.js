Component({
    properties: {
        checked: { type: Boolean, value: false },
        disabled: { type: Boolean, value: false },
        loading: { type: Boolean, value: false },
        size: { type: String, value: 'md' },
        activeText: { type: String, value: '' },
        inactiveText: { type: String, value: '' },
    },
    methods: {
        onToggle() {
            const { disabled, loading, checked } = this.data;
            if (disabled || loading)
                return;
            this.triggerEvent('change', { checked: !checked });
        },
        noop() {
        },
    },
});
