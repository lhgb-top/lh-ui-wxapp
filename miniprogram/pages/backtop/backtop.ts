/**
 * backtop demo
 * 页面级滚动驱动：scrollTop 由 onPageScroll 注入；未传 target 时点击走
 * wx.pageScrollTo 页面级滚动兜底
 */
Page({
  data: {
    scrollTop: 0,
  },
  onPageScroll(this: { data: { scrollTop: number }; setData: (d: Record<string, unknown>) => void }, event: { scrollTop: number }) {
    this.setData({ scrollTop: event.scrollTop })
  },
  onBackTopTap() {
    console.log('backtop click')
  },
})
