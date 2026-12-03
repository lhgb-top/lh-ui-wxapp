/**
 * root-portal demo
 */
Page({
  data: {
    visible: false,
    secondVisible: false,
  },
  onToggle(this: { setData: (d: Record<string, unknown>) => void }) {
    this.setData({ visible: !this.data.visible })
  },
  onToggleSecond(this: { setData: (d: Record<string, unknown>) => void }) {
    this.setData({ secondVisible: !this.data.secondVisible })
  },
  noop() {},
})
