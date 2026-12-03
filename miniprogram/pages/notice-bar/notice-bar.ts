/**
 * notice-bar demo —— 公告栏演示
 *
 * 【真验证】跑马灯滚动（setData 驱动）、无缝循环、重播只有开发者工具
 * 预览才能看到运行时行为；本页覆盖基础 / 图标可关闭 / 静止模式 / 速率
 * 与延迟 / 重播 / 多行堆叠 / 短文案等形态，供 P0 走查。
 */
Page({
  data: {
    longText: '系统公告：lh-ui 家族新增 navbar / tabbar / action-sheet / notice-bar / barcode 五个组件族成员，欢迎体验。',
    shortText: '短文案不滚动',
    multiText: '第一行公告内容\n第二行公告内容',
  },
  onClose() {
    wx.showToast({ title: 'close', icon: 'none' })
  },
  onReplay() {
    wx.showToast({ title: 'replay', icon: 'none' })
  },
  replay() {
    this.selectComponent('#notice').replay()
  },
})
