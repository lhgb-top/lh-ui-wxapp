/**
 * 风默文学 · 图片
 *
 * 内置 <image mode>（fit 映射）+ lazy-load 原生懒加载；
 * 失败显示 alt 占位；preview 开启时点击走 wx.previewImage 原生预览。
 */

/** CSS object-fit → 小程序 <image> mode 映射（none/scale-down 无完全等价取 center/aspectFit） */
const LH_IMAGE_FIT_TO_MODE: Record<string, string> = {
  fill: 'scaleToFill',
  contain: 'aspectFit',
  cover: 'aspectFill',
  none: 'center',
  'scale-down': 'aspectFit',
}

Component({
  properties: {
    /** 图片地址 */
    src: { type: String, value: '' },
    /** 替代文本（a11y + 失败占位文案） */
    alt: { type: String, value: '' },
    /** 裁切模式（映射 <image> mode） */
    fit: { type: String, value: 'cover' },
    /** 是否可点击预览（wx.previewImage） */
    preview: { type: Boolean, value: false },
    /** 预览图列表（未传时退化为 [src]） */
    previewSrcList: { type: Array, value: [] },
    /** 懒加载（<image> 原生 lazy-load） */
    lazy: { type: Boolean, value: false },
  },

  data: {
    mode: 'aspectFill',
    loadError: false,
  },

  observers: {
    'src, fit'() {
      this.setData({ loadError: false, mode: LH_IMAGE_FIT_TO_MODE[this.data.fit] || 'aspectFill' })
    },
  },

  lifetimes: {
    attached() {
      this.setData({ mode: LH_IMAGE_FIT_TO_MODE[this.data.fit] || 'aspectFill' })
    },
  },

  methods: {
    onImgError() {
      this.setData({ loadError: true })
      this.triggerEvent('error', {})
    },
    onImgClick() {
      this.triggerEvent('click', {})
      if (!this.data.preview) return
      const urls = (this.data.previewSrcList as string[]).length
        ? (this.data.previewSrcList as string[])
        : [this.data.src]
      wx.previewImage({ urls })
    },
  },
})
