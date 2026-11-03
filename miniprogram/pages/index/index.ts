/**
 * demo 首页：组件清单导航
 */
Page({
  data: {
    components: [
      'button',
      'icon',
      'input',
      'tag',
      'checkbox',
      'radio',
      'switch',
      'dialog',
      'message',
    ],
  },
  onTap(event: { currentTarget?: { dataset?: { name?: string } } }) {
    const name = event.currentTarget?.dataset?.name
    if (name) wx.navigateTo({ url: `/pages/${name}/${name}` })
  },
})
