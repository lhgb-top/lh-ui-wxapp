/**
 * date-picker demo
 */
Page({
  data: {
    value: null as unknown as Date,
    monthValue: null as unknown as Date,
  },
  onChange(this: { setData: (d: Record<string, unknown>) => void }, event: { detail?: { value?: Date } }) {
    this.setData({ value: event.detail?.value ?? null })
  },
  onMonthChange(this: { setData: (d: Record<string, unknown>) => void }, event: { detail?: { value?: Date } }) {
    this.setData({ monthValue: event.detail?.value ?? null })
  },
})
