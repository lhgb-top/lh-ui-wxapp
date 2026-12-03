/**
 * input-number demo
 */
Page({
  data: {
    count: 1,
    stepCount: 2,
  },
  onChange(this: { setData: (d: Record<string, unknown>) => void }, event: { detail?: { value?: number } }) {
    this.setData({ count: event.detail?.value ?? 0 })
  },
  onStepChange(this: { setData: (d: Record<string, unknown>) => void }, event: { detail?: { value?: number } }) {
    this.setData({ stepCount: event.detail?.value ?? 0 })
  },
})
