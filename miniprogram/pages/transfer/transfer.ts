/**
 * transfer demo
 */
Page({
  data: {
    value: [] as Array<string | number>,
    data: [
      { key: '1', label: '备选项 1' },
      { key: '2', label: '备选项 2' },
      { key: '3', label: '备选项 3' },
      { key: '4', label: '备选项 4', disabled: true },
      { key: '5', label: '备选项 5' },
    ],
  },
  onChange(this: { setData: (d: Record<string, unknown>) => void }, event: { detail?: { value?: Array<string | number> } }) {
    this.setData({ value: event.detail?.value ?? [] })
  },
})
