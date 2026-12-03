Component({
    properties: {
        checked: { type: Boolean, value: false },
        ariaLabel: { type: String, value: '' },
    },
    methods: {
        onToggle() {
            this.triggerEvent('change', { checked: !this.data.checked });
        },
    },
});
