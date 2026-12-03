/**
 * pagination demo
 */
Page({
  data: {
    current: 3,
    pageSize: 10,
  },
  onPageChange(this: { data: { current: number; pageSize: number }; setData: (d: Record<string, unknown>) => void }, event: { detail: { current: number; pageSize: number } }) {
    this.setData({ current: event.detail.current })
    console.log('change', event.detail)
  },
  onSizeChange(this: { data: { current: number; pageSize: number }; setData: (d: Record<string, unknown>) => void }, event: { detail: { pageSize: number } }) {
    this.setData({ pageSize: event.detail.pageSize, current: 1 })
    console.log('size-change', event.detail)
  },
})
