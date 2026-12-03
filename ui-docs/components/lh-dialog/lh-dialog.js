const LH_DIALOG_Z_INDEX = 1000;
Component({
    properties: {
        visible: { type: Boolean, value: false },
        title: { type: String, value: '' },
        width: { type: null, value: '' },
        top: { type: String, value: '' },
        lockScroll: { type: Boolean, value: true },
        closeOnClickModal: { type: Boolean, value: true },
        closeOnPressEscape: { type: Boolean, value: true },
        position: { type: String, value: 'center' },
        zIndex: { type: Number, value: LH_DIALOG_Z_INDEX },
    },
    data: {
        popperStyle: '',
    },
    observers: {
        'visible, title, width, top, position, zIndex'() {
            this.computeStyle();
        },
    },
    lifetimes: {
        attached() {
            this.computeStyle();
        },
    },
    methods: {
        computeStyle() {
            const { top, zIndex, width, position } = this.properties;
            const decls = [`z-index: ${zIndex || LH_DIALOG_Z_INDEX}`];
            if (top)
                decls.push(`top: ${top}`);
            if (width !== '' && width !== undefined && width !== null) {
                decls.push(`width: ${typeof width === 'number' ? `${width}rpx` : String(width)}`);
            }
            if (position !== 'center')
                decls.push(`align-self: ${position === 'top' ? 'flex-start' : 'flex-end'}`);
            this.setData({ popperStyle: decls.map((d) => `${d};`).join(' ') });
        },
        onModalClick() {
            if (this.properties.closeOnClickModal) {
                this.triggerEvent('close', { reason: 'modalClick' });
            }
        },
        onClose() {
            this.triggerEvent('close', { reason: 'close' });
        },
        noop() {
        },
    },
});
