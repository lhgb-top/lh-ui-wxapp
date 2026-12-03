/**
 * affix demo
 * 页面级滚动驱动：scrollTop 由 onPageScroll 注入（页面滚动场景）
 */
Page({
  data: {
    scrollTop: 0,
  },
  onPageScroll(this: { data: { scrollTop: number }; setData: (d: Record<string, unknown>) => void }, event: { scrollTop: number }) {
    this.setData({ scrollTop: event.scrollTop })
  },
  onAffixChange(event: { detail: { fixed: boolean } }) {
    console.log('affix change', event.detail)
  },
})
