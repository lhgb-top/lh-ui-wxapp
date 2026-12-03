/**
 * action-sheet demo —— 动作面板演示
 *
 * 【真验证】进出过渡（--visible 修饰类 transform）、遮罩半透明、分组
 * 分隔线只有在开发者工具预览才能看到效果；本页覆盖基础 / 分组 / 禁用
 * 与危险色 / 二级说明与取消文案 / 遮罩锁定等形态，供 P0 走查。
 */
Page({
  data: {
    basicVisible: false,
    groupedVisible: false,
    dangerVisible: false,
    subVisible: false,
    hiddenCancelVisible: false,
    lockMaskVisible: false,
    basicResult: '',
    basicItems: [{ name: '拍照' }, { name: '从相册选择' }],
    groupedItems: [
      { name: '保存图片', group: '操作' },
      { name: '分享给好友', group: '操作' },
      { name: '查看详情' },
    ],
    dangerItems: [
      { name: '删除照片', group: '操作', color: 'danger' },
      { name: '设为壁纸', group: '操作' },
    ],
    subItems: [
      { name: '保存', subname: '保存到本地相册' },
      { name: '收藏', subname: '加入我的收藏' },
    ],
  },
  openBasic() {
    this.setData({ basicVisible: true })
  },
  onBasicSelect(e) {
    this.setData({ basicResult: e.detail.item.name })
  },
  onBasicCancel() {
    wx.showToast({ title: 'cancel', icon: 'none' })
  },
  onBasicUpdate() {
    this.setData({ basicVisible: false })
  },
  openGrouped() {
    this.setData({ groupedVisible: true })
  },
  onGroupedSelect(e) {
    wx.showToast({ title: e.detail.item.name, icon: 'none' })
  },
  onGroupedUpdate() {
    this.setData({ groupedVisible: false })
  },
  openDanger() {
    this.setData({ dangerVisible: true })
  },
  onDangerSelect(e) {
    wx.showToast({ title: e.detail.item.name, icon: 'none' })
  },
  onDangerUpdate() {
    this.setData({ dangerVisible: false })
  },
  openSub() {
    this.setData({ subVisible: true })
  },
  onSubSelect(e) {
    wx.showToast({ title: e.detail.item.name, icon: 'none' })
  },
  onSubUpdate() {
    this.setData({ subVisible: false })
  },
  openHiddenCancel() {
    this.setData({ hiddenCancelVisible: true })
  },
  onHiddenCancelUpdate() {
    this.setData({ hiddenCancelVisible: false })
  },
  openLockMask() {
    this.setData({ lockMaskVisible: true })
  },
  onLockMaskUpdate() {
    this.setData({ lockMaskVisible: false })
  },
})
