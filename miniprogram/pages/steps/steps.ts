/**
 * steps demo
 */
Page({
  data: {
    current: 1,
  },
  onStepChange(this: { data: { current: number }; setData: (d: Record<string, unknown>) => void }, event: { detail: { current: number } }) {
    this.setData({ current: event.detail.current })
  },
  onNext(this: { data: { current: number }; setData: (d: Record<string, unknown>) => void }) {
    this.setData({ current: this.data.current + 1 })
  },
})
