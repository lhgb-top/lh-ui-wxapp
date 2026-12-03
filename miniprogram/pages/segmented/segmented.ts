/**
 * segmented demo
 */
Page({
  data: {
    seg: 'd',
    segBlock: 'w',
    options: [
      { label: '日', value: 'd' },
      { label: '周', value: 'w' },
      { label: '月', value: 'm' },
      { label: '年', value: 'y' },
    ],
  },
  onChange(this: { setData: (d: Record<string, unknown>) => void }, event: { detail?: { value?: string } }) {
    this.setData({ seg: event.detail?.value ?? '' })
  },
  onBlockChange(this: { setData: (d: Record<string, unknown>) => void }, event: { detail?: { value?: string } }) {
    this.setData({ segBlock: event.detail?.value ?? '' })
  },
})
