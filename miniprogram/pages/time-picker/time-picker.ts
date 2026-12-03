/**
 * time-picker demo
 */
Page({
  data: {
    value: null as unknown as Date,
    hourRange: null as unknown as Date,
  },
  onChange(this: { setData: (d: Record<string, unknown>) => void }, event: { detail?: { value?: Date } }) {
    this.setData({ value: event.detail?.value ?? null })
  },
  onHourRangeChange(this: { setData: (d: Record<string, unknown>) => void }, event: { detail?: { value?: Date } }) {
    this.setData({ hourRange: event.detail?.value ?? null })
  },
})
