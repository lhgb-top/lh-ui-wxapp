/**
 * 风默文学 · 标签
 */
Component({
  properties: {
    text: { type: String, value: '' },
    type: { type: String, value: 'default' },
    /** 装饰性标签对读屏隐藏 */
    decorative: { type: Boolean, value: false },
  },
})
