/**
 * mentions demo
 */
Page({
  data: {
    text: '',
    multiline: '',
    members: [
      { label: '张三', value: 'zhangsan' },
      { label: '李四', value: 'lisi' },
      { label: '王五', value: 'wangwu' },
      { label: '赵六（禁用）', value: 'zhaoliu', disabled: true },
    ],
  },
  onChange(this: { setData: (d: Record<string, unknown>) => void }, event: { detail?: { value?: string } }) {
    this.setData({ text: event.detail?.value ?? '' })
  },
  onMultilineChange(this: { setData: (d: Record<string, unknown>) => void }, event: { detail?: { value?: string } }) {
    this.setData({ multiline: event.detail?.value ?? '' })
  },
  onSelect(event: { detail?: { option?: { label?: string; value?: string } } }) {
    wx.showToast({
      title: `选中：${event.detail?.option?.label ?? ''}（${event.detail?.option?.value ?? ''}）`,
      icon: 'none',
    })
  },
})
