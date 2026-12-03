/**
 * autocomplete demo
 */
Page({
  data: {
    value: '',
    manual: '',
    options: [
      { label: '水墨风格', value: 'ink' },
      { label: '水墨丹青', value: 'ink-painting' },
      { label: '青绿山水', value: 'landscape' },
      { label: '工笔重彩', value: 'gongbi' },
    ],
  },
  onChange(this: { setData: (d: Record<string, unknown>) => void }, event: { detail?: { value?: string } }) {
    this.setData({ value: event.detail?.value ?? '' })
  },
  onManualChange(this: { setData: (d: Record<string, unknown>) => void }, event: { detail?: { value?: string } }) {
    this.setData({ manual: event.detail?.value ?? '' })
  },
  onSelect(event: { detail?: { value?: string | number } }) {
    wx.showToast({ title: `选中提交值：${event.detail?.value ?? ''}`, icon: 'none' })
  },
})
