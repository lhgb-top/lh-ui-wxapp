Component({
    properties: {
        text: { type: String, value: '' },
        checked: { type: Boolean, value: false },
        disabled: { type: Boolean, value: false },
        size: { type: String, value: 'md' },
        decorative: { type: Boolean, value: false },
    },
    methods: {
        onTap() {
            const { disabled, checked } = this.data;
            if (disabled)
                return;
            this.triggerEvent('change', { checked: !checked });
        },
    },
});
