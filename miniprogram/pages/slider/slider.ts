/**
 * slider demo
 */
Page({
  data: {
    value: 30,
    stepValue: 40,
    rangeValue: 50,
  },
  onChange(this: { setData: (d: Record<string, unknown>) => void }, event: { detail?: { value?: number } }) {
    this.setData({ value: event.detail?.value ?? 0 })
  },
  onStepChange(this: { setData: (d: Record<string, unknown>) => void }, event: { detail?: { value?: number } }) {
    this.setData({ stepValue: event.detail?.value ?? 0 })
  },
  onRangeChange(this: { setData: (d: Record<string, unknown>) => void }, event: { detail?: { value?: number } }) {
    this.setData({ rangeValue: event.detail?.value ?? 0 })
  },
})
