const LH_AVATAR_FIT_TO_MODE = {
    fill: 'scaleToFill',
    contain: 'aspectFit',
    cover: 'aspectFill',
    none: 'center',
    'scale-down': 'aspectFit',
};
function firstChar(text) {
    if (!text)
        return '';
    const iterator = text[Symbol.iterator]();
    const first = iterator.next();
    return first.done ? '' : first.value;
}
Component({
    properties: {
        src: { type: String, value: '' },
        alt: { type: String, value: '' },
        icon: { type: String, value: '' },
        text: { type: String, value: '' },
        shape: { type: String, value: 'circle' },
        size: { type: String, value: 'md' },
        fit: { type: String, value: 'cover' },
    },
    data: {
        mode: 'aspectFill',
        showImage: false,
        displayText: '',
        loadError: false,
    },
    observers: {
        'src, icon, text, shape, size, fit'() {
            this.setData({ loadError: false });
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
            const { src, fit, text } = this.properties;
            this.setData({
                mode: LH_AVATAR_FIT_TO_MODE[fit] || 'aspectFill',
                showImage: Boolean(src),
                displayText: firstChar(text),
            });
        },
        onImgError() {
            this.setData({ loadError: true });
            this.triggerEvent('error', {});
        },
    },
});
