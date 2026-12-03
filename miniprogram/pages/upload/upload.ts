/**
 * upload demo
 */
Page({
  data: {
    action: '',
  },
  onChange(event: { detail?: { files?: unknown[] } }) {
    console.log('upload change', event.detail?.files)
  },
  onSuccess(event: { detail?: { file?: { name?: string } } }) {
    wx.showToast({ title: `${event.detail?.file?.name ?? ''} 上传成功`, icon: 'none' })
  },
  onError(event: { detail?: { reason?: string } }) {
    wx.showToast({ title: event.detail?.reason ?? '上传失败', icon: 'none' })
  },
})
