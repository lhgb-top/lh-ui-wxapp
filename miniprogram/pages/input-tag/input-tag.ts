/**
 * input-tag demo
 */
Page({
  data: {
    tags: ['水墨'] as string[],
    commaTags: [] as string[],
    limited: ['a', 'b'] as string[],
  },
  onChange(this: { setData: (d: Record<string, unknown>) => void }, event: { detail?: { value?: string[] } }) {
    this.setData({ tags: event.detail?.value ?? [] })
  },
  onCommaChange(this: { setData: (d: Record<string, unknown>) => void }, event: { detail?: { value?: string[] } }) {
    this.setData({ commaTags: event.detail?.value ?? [] })
  },
  onLimitedChange(this: { setData: (d: Record<string, unknown>) => void }, event: { detail?: { value?: string[] } }) {
    this.setData({ limited: event.detail?.value ?? [] })
  },
  onAdd(event: { detail?: { tag?: string } }) {
    wx.showToast({ title: `已添加：${event.detail?.tag ?? ''}`, icon: 'none' })
  },
  onRemove(event: { detail?: { tag?: string } }) {
    wx.showToast({ title: `已移除：${event.detail?.tag ?? ''}`, icon: 'none' })
  },
})
