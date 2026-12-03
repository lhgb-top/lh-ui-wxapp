/**
 * signature demo —— 签名演示（canvas 2d 触控笔迹）
 *
 * 【真验证】canvas 2d 触控绘制、dpr 后备存储、橡皮擦合成、wx.canvasToTempFilePath
 * 导出到只有在开发者工具预览才能看到效果；本页覆盖基础 / 辅助线 / 自定义笔色线宽
 * 背景色 / 高度 / 橡皮擦 / 禁用 / 事件等形态，供 P0 走查。
 */
Page({
  data: {
    basicEmpty: true,
    // 最近事件文案（start / signing / end / export）
    signEventText: '',
  },

  /** 基础用法：经 selectComponent 调用组件方法 */
  onUndoBasic() {
    const sig = this.selectComponent('#sig-basic') as unknown as {
      undo: () => void
      isEmpty: () => boolean
    }
    sig?.undo()
    this.setData({ basicEmpty: sig?.isEmpty() ?? true })
  },

  onClearBasic() {
    const sig = this.selectComponent('#sig-basic') as unknown as {
      clear: () => void
      isEmpty: () => boolean
    }
    sig?.clear()
    this.setData({ basicEmpty: sig?.isEmpty() ?? true })
  },

  onExportBasic() {
    const sig = this.selectComponent('#sig-basic') as unknown as {
      toDataURL: (type?: string, quality?: number) => void
    }
    sig?.toDataURL('image/png', 1)
  },

  onSignStart(e: { detail?: { point?: { x: number; y: number } } }) {
    this.setData({ signEventText: `start (${e.detail?.point?.x}, ${e.detail?.point?.y})` })
  },

  onSigning(e: { detail?: { point?: { x: number; y: number } } }) {
    this.setData({ signEventText: `signing (${e.detail?.point?.x}, ${e.detail?.point?.y})` })
  },

  onSignEnd(e: { detail?: { point?: { x: number; y: number } } }) {
    this.setData({ signEventText: `end (${e.detail?.point?.x}, ${e.detail?.point?.y})` })
  },

  /** toDataURL 异步导出结果经 export 事件传回（tempFilePath） */
  onExport(e: { detail?: { url?: string } }) {
    wx.showModal({ title: '导出成功', content: e.detail?.url ?? '' })
  },
})
