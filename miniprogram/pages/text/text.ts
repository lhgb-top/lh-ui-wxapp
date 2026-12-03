/**
 * text demo
 */
Page({
  onCopy(event: { detail?: { text?: string } }) {
    wx.showToast({ title: `已复制：${event.detail?.text ?? ''}`, icon: 'none' })
  },
})
