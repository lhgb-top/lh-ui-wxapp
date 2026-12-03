/**
 * floating-panel demo —— 悬浮面板演示（fixed 底部吸附 + touch 拖拽）
 *
 * 【真验证】拖拽跟手 / 松手吸附 / 受控档位回写只有在开发者工具预览才能看到
 * 效果；本页覆盖默认锚点 / 自定义锚点 / 仅头部拖拽 / 禁用 / 自定义头部 /
 * 无安全区等形态，供 P0 走查。
 */
Page({
  data: {
    basicIndex: 0,
    basicHeight: 60,
    customAnchors: [100, 200, '60%'],
    customIndex: 0,
  },

  onBasicChange(e: { detail?: { index: number } }) {
    this.setData({ basicIndex: e.detail?.index ?? 0 })
  },

  onHeightChange(e: { detail?: { height: number } }) {
    this.setData({ basicHeight: e.detail?.height ?? 60 })
  },

  onNextAnchor() {
    this.setData({ basicIndex: this.data.basicIndex === 0 ? 1 : 0 })
  },

  onCustomChange(e: { detail?: { index: number } }) {
    this.setData({ customIndex: e.detail?.index ?? 0 })
  },
})
