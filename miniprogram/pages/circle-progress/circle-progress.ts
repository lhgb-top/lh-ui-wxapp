/**
 * circle-progress demo —— 进度环演示（canvas 2d 形态）
 *
 * 【真验证】canvas 2d 渲染、dpr 后备存储、渐变色组只有在开发者工具预览
 * 才能看到效果；本页覆盖基础 / 渐变 / 逆时针 / 起始角 / 无文案 / 自定义
 * 尺寸与轨道色等形态，供 P0 走查。
 */
Page({
  data: {
    value: 60,
  },

  /** 滑动 demo 区联动 model-value（纯受控，无事件回传） */
  onValueChange(event: { detail: { value: number } }) {
    this.setData({ value: event.detail.value })
  },
})
