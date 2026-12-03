Component({
    properties: {
        elevated: { type: Boolean, value: false },
        padding: { type: String, value: 'default' },
        shadow: { type: String, value: 'none' },
    },
    methods: {
        onTap(e) {
            this.triggerEvent('tap', e.detail);
        },
    },
});
