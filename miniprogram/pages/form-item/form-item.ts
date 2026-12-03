/**
 * form-item demo
 */
Page({
  data: {
    model: {
      name: '',
      email: 'not-an-email',
      note: '',
    },
    rules: {
      name: [{ required: true, message: '请输入名称' }],
      email: [{ required: true, message: '请输入邮箱' }, { type: 'email', message: '邮箱格式不正确' }],
    },
    model2: {
      code: '',
    },
  },
  onNameInput(this: { setData: (d: Record<string, unknown>) => void }, event: { detail?: { value?: string } }) {
    this.setData({ 'model.name': event.detail?.value ?? '' })
  },
  onEmailInput(this: { setData: (d: Record<string, unknown>) => void }, event: { detail?: { value?: string } }) {
    this.setData({ 'model.email': event.detail?.value ?? '' })
  },
  onNoteInput(this: { setData: (d: Record<string, unknown>) => void }, event: { detail?: { value?: string } }) {
    this.setData({ 'model.note': event.detail?.value ?? '' })
  },
  onCodeInput(this: { setData: (d: Record<string, unknown>) => void }, event: { detail?: { value?: string } }) {
    this.setData({ 'model2.code': event.detail?.value ?? '' })
  },
  onSubmit(this: { selectComponent: (id: string) => { validate?: () => Promise<unknown> } | undefined }) {
    const form = this.selectComponent('#item-form')
    if (!form?.validate) return
    form
      .validate()
      .then(() => wx.showToast({ title: '校验通过', icon: 'success' }))
      .catch(() => wx.showToast({ title: '校验失败', icon: 'none' }))
  },
  onSubmit2(this: { selectComponent: (id: string) => { validate?: () => Promise<unknown> } | undefined }) {
    const form = this.selectComponent('#item-form-2')
    if (!form?.validate) return
    form
      .validate()
      .then(() => wx.showToast({ title: '校验通过', icon: 'success' }))
      .catch(() => wx.showToast({ title: '校验失败', icon: 'none' }))
  },
})
