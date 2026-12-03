/**
 * dropdown demo
 */
Page({
  onCommand(event: { detail: { command: string | number } }) {
    console.log('command', event.detail)
    wx.showToast({ title: String(event.detail.command), icon: 'none' })
  },
})
