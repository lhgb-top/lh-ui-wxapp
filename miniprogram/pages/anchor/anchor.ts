/**
 * anchor demo
 * 页面级滚动驱动：scrollTop 由 onPageScroll 注入；锚点为页面内的具名节点
 */
Page({
  data: {
    scrollTop: 0,
    items: [
      { id: 'section-1', title: '区块一' },
      { id: 'section-2', title: '区块二' },
      { id: 'section-3', title: '区块三' },
    ],
  },
  onPageScroll(this: { data: { scrollTop: number }; setData: (d: Record<string, unknown>) => void }, event: { scrollTop: number }) {
    this.setData({ scrollTop: event.scrollTop })
  },
  onAnchorChange(event: { detail: { id: string } }) {
    console.log('anchor change', event.detail)
  },
  onAnchorClick(event: { detail: { id: string } }) {
    console.log('anchor click', event.detail)
  },
})
