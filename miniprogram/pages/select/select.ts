/**
 * select demo
 */
Page({
  data: {
    value: '',
    filterable: '',
    options: [
      { label: '选项一', value: '1' },
      { label: '选项二', value: '2' },
      { label: '选项三', value: '3' },
    ],
  },
  onChange(this: { setData: (d: Record<string, unknown>) => void }, event: { detail?: { value?: string } }) {
    this.setData({ value: event.detail?.value ?? '' })
  },
  onFilterableChange(this: { setData: (d: Record<string, unknown>) => void }, event: { detail?: { value?: string } }) {
    this.setData({ filterable: event.detail?.value ?? '' })
  },
})
