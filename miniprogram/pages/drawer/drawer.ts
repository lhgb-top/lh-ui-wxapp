/**
 * drawer demo
 */
Page({
  data: {
    visible: false,
    visibleLeft: false,
  },
  openRight(this: { data: { visible: boolean }; setData: (d: Record<string, unknown>) => void }) {
    this.setData({ visible: true })
  },
  closeRight(this: { data: { visible: boolean }; setData: (d: Record<string, unknown>) => void }) {
    this.setData({ visible: false })
  },
  openLeft(this: { data: { visibleLeft: boolean }; setData: (d: Record<string, unknown>) => void }) {
    this.setData({ visibleLeft: true })
  },
  closeLeft(this: { data: { visibleLeft: boolean }; setData: (d: Record<string, unknown>) => void }) {
    this.setData({ visibleLeft: false })
  },
})
