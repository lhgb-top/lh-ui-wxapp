/**
 * notification demo
 * 页面放一个 lh-notification-host 即可使用 openLhNotification 服务
 */
Page({
  onOpen() {
    openLhNotification({
      title: '系统通知',
      content: '这是一条通知消息',
      type: 'info',
    })
  },
  onSuccess() {
    openLhNotification.success('保存成功')
  },
  onWarning() {
    openLhNotification.warning('存储空间即将用尽')
  },
  onDanger() {
    openLhNotification.danger('同步失败，请检查网络')
  },
  onDangerErrorType() {
    openLhNotification({ title: '错误', type: 'error' })
  },
  onCustomPosition() {
    openLhNotification({
      title: '左下角通知',
      position: 'bottom-left',
      duration: 0,
    })
  },
  onCloseAll() {
    closeAllLhNotifications()
  },
})
