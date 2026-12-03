Component({
    properties: {
        title: { type: String, value: '' },
        desc: { type: String, value: '' },
        icon: { type: String, value: '' },
        iconTone: { type: String, value: 'accent' },
        arrow: { type: Boolean, value: true },
        disabled: { type: Boolean, value: false },
    },
    methods: {
        onTap() {
            if (this.data.disabled)
                return;
            this.triggerEvent('tap');
        },
    },
});
