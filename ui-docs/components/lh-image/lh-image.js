const LH_IMAGE_FIT_TO_MODE = {
    fill: 'scaleToFill',
    contain: 'aspectFit',
    cover: 'aspectFill',
    none: 'center',
    'scale-down': 'aspectFit',
};
Component({
    properties: {
        src: { type: String, value: '' },
        alt: { type: String, value: '' },
        fit: { type: String, value: 'cover' },
        preview: { type: Boolean, value: false },
        previewSrcList: { type: Array, value: [] },
        lazy: { type: Boolean, value: false },
    },
    data: {
        mode: 'aspectFill',
        loadError: false,
    },
    observers: {
        'src, fit'() {
            this.setData({ loadError: false, mode: LH_IMAGE_FIT_TO_MODE[this.data.fit] || 'aspectFill' });
        },
    },
    lifetimes: {
        attached() {
            this.setData({ mode: LH_IMAGE_FIT_TO_MODE[this.data.fit] || 'aspectFill' });
        },
    },
    methods: {
        onImgError() {
            this.setData({ loadError: true });
            this.triggerEvent('error', {});
        },
        onImgClick() {
            this.triggerEvent('click', {});
            if (!this.data.preview)
                return;
            const urls = this.data.previewSrcList.length
                ? this.data.previewSrcList
                : [this.data.src];
            wx.previewImage({ urls });
        },
    },
});
