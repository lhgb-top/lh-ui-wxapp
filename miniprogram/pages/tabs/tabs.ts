/**
 * tabs demo
 */
Page({
  data: {
    activeName: 'a',
    closableActive: 'x',
  },
  onTabChange(this: { data: { activeName: string }; setData: (d: Record<string, unknown>) => void }, event: { detail: { name: string } }) {
    this.setData({ activeName: event.detail.name })
  },
  onRemove(event: { detail: { name: string } }) {
    console.log('tab-remove', event.detail)
  },
})
