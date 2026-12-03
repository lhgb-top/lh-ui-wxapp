/**
 * calendar demo
 */
Page({
  data: {
    value: null as unknown as Date,
    range: null as unknown as Date[],
  },
  onChange(this: { setData: (d: Record<string, unknown>) => void }, event: { detail?: { value?: Date } }) {
    this.setData({ value: event.detail?.value ?? null })
  },
  onRangeChange(this: { setData: (d: Record<string, unknown>) => void }, event: { detail?: { value?: Date[] } }) {
    this.setData({ range: event.detail?.value ?? null })
  },
})
