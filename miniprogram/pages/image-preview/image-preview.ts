/**
 * image-preview demo —— 图片预览演示（wx.previewImage 原生 API 薄壳）
 *
 * 【真验证】原生缩放 / 滑动 / 双指能力只有在开发者工具 / 真机预览才能
 * 体验；本页覆盖 slot 触发器打开、受控 model-value 回写、方法调用
 * （open / close）、循环归一等形态，供 P0 走查。
 */
Page({
  data: {
    images: [
      'https://lhgb.top/images/ink-1.jpg',
      'https://lhgb.top/images/ink-2.jpg',
      'https://lhgb.top/images/ink-3.jpg',
      'https://lhgb.top/images/ink-4.jpg',
    ],
    currentIndex: -1,
  },

  /** bind:change 回写受控 model-value（update:model-value 同效） */
  onChange(this: { setData: (d: Record<string, unknown>) => void }, event: { detail: { index: number } }) {
    this.setData({ currentIndex: event.detail.index })
  },

  /** bind:close 回写关闭态 */
  onClose(this: { setData: (d: Record<string, unknown>) => void }) {
    this.setData({ currentIndex: -1 })
  },

  /** 方法调用：从第 2 张打开（selectComponent → open） */
  onOpenAt(this: { selectComponent: (id: string) => { open?: (index?: number) => void } | undefined }, event: { currentTarget: { dataset: { index: number } } }) {
    const index = event.currentTarget.dataset.index
    this.selectComponent('#preview')?.open?.(index)
  },

  /** 方法调用：close（无原生关闭 API：置 modelValue=-1 并 triggerEvent close） */
  onCloseByMethod(this: { selectComponent: (id: string) => { close?: () => void } | undefined }) {
    this.selectComponent('#preview')?.close?.()
  },
})
