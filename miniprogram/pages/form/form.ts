/**
 * form demo（lh-form + lh-form-item + 表单类控件组合）
 */
Page({
  data: {
    model: {
      name: '',
      count: 1,
      rate: 3,
      slide: 30,
      seg: 'b',
    },
    rules: {
      name: [{ required: true, message: '请输入名称', trigger: 'blur' }],
    },
  },
  onNameInput(this: { data: { model: { name: string } }; setData: (d: Record<string, unknown>) => void }, event: { detail?: { value?: string } }) {
    const value = event.detail?.value ?? ''
    this.setData({ 'model.name': value })
  },
  onCountChange(this: { setData: (d: Record<string, unknown>) => void }, event: { detail?: { value?: number } }) {
    this.setData({ 'model.count': event.detail?.value ?? 0 })
  },
  onRateChange(this: { setData: (d: Record<string, unknown>) => void }, event: { detail?: { value?: number } }) {
    this.setData({ 'model.rate': event.detail?.value ?? 0 })
  },
  onSlideChange(this: { setData: (d: Record<string, unknown>) => void }, event: { detail?: { value?: number } }) {
    this.setData({ 'model.slide': event.detail?.value ?? 0 })
  },
  onSegChange(this: { setData: (d: Record<string, unknown>) => void }, event: { detail?: { value?: string } }) {
    this.setData({ 'model.seg': event.detail?.value ?? '' })
  },
  onSubmit(this: { selectComponent: (id: string) => { validate?: () => Promise<unknown> } | undefined }) {
    const form = this.selectComponent('#demo-form')
    if (!form?.validate) return
    form
      .validate()
      .then(() => wx.showToast({ title: '校验通过', icon: 'success' }))
      .catch(() => wx.showToast({ title: '校验失败', icon: 'none' }))
  },
  onReset(this: { selectComponent: (id: string) => { resetFields?: () => void } | undefined }) {
    this.selectComponent('#demo-form')?.resetFields?.()
    this.setData({ model: { name: '', count: 1, rate: 3, slide: 30, seg: 'b' } })
  },
})
