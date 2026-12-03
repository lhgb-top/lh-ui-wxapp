/**
 * collapse demo
 */
Page({
  onChange(event: { detail?: { value?: Array<string | number> } }) {
    console.log('激活键变化：', event.detail?.value ?? [])
  },
})
