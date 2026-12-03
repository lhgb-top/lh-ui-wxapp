/**
 * navbar demo —— 顶部导航栏演示
 *
 * 【真验证】fixed 占位、事件回调、iconfont 字形只有在开发者工具预览
 * 才能看到效果；本页覆盖基础 / 图文同显 / 仅图标 / 固顶占位 / 无分隔线 /
 * 自定义标题插槽等形态，供 P0 走查。
 */
Page({
  onBack() {
    wx.showToast({ title: 'left-click', icon: 'none' })
  },
  onSetting() {
    wx.showToast({ title: 'right-click', icon: 'none' })
  },
  onTip() {
    wx.showToast({ title: 'right-click', icon: 'none' })
  },
})
