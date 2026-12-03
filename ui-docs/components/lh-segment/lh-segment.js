Component({
    properties: {
        items: { type: Array, value: [] },
        active: { type: String, value: '' },
        disabled: { type: Boolean, value: false },
        size: { type: String, value: 'md' },
    },
    methods: {
        onTap(e) {
            const { disabled, active } = this.data;
            if (disabled)
                return;
            const value = e.currentTarget.dataset.value;
            if (!value || value === active)
                return;
            this.triggerEvent('change', { active: value });
        },
    },
});
