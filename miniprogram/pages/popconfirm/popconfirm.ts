/**
 * popconfirm demo
 */
Page({
  onConfirm() {
    wx.showToast({ title: '已确认', icon: 'none' })
  },
  onCancel() {
    wx.showToast({ title: '已取消', icon: 'none' })
  },
})
