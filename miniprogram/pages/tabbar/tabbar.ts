/**
 * tabbar demo —— 底部标签栏演示
 *
 * 【真验证】角标 / 圆点 / 激活态图标 / 安全区留白只有在开发者工具预览
 * 才能看到效果；本页覆盖基础（固底受控）/ 角标圆点 / 禁用项 / 激活态
 * 图标等形态，供 P0 走查。不集成路由（DEV-F1 先例），select 回调里
 * 自行 wx.switchTab 等导航动作。
 */
Page({
  data: {
    active: 0,
    active2: 0,
    active3: 0,
    items: [
      { text: '首页', icon: 'home', activeIcon: 'home-fill' },
      { text: '发现', icon: 'find', activeIcon: 'find-fill' },
      { text: '消息', icon: 'message', activeIcon: 'message-fill' },
      { text: '我的', icon: 'user', activeIcon: 'user-fill' },
    ],
    badgeItems: [
      { text: '消息', icon: 'message', badge: 120 },
      { text: '动态', icon: 'find', badge: 5 },
      { text: '通知', icon: 'notification', dot: true },
    ],
    disabledItems: [
      { text: '首页', icon: 'home' },
      { text: '禁用', icon: 'user', disabled: true },
    ],
  },
  onSelect(e) {
    this.setData({ active: e.detail.index })
  },
  onUpdate(e) {
    this.setData({ active: e.detail.value })
  },
  onSelect2(e) {
    this.setData({ active2: e.detail.index })
  },
  onUpdate2(e) {
    this.setData({ active2: e.detail.value })
  },
  onSelect3(e) {
    this.setData({ active3: e.detail.index })
  },
  onUpdate3(e) {
    this.setData({ active3: e.detail.value })
  },
})
