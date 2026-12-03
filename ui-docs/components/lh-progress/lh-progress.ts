/**
 * lh-ui · Progress 进度条
 *
 * 纯展示组件：朱砂→鎏金渐变填充轨道（设计稿 .progress 口径）。
 * percent 受控由父页面写回；环形/分步形态暂不支持（场景只有线性阅读进度）。
 */

Component({
  properties: {
    /** 进度百分比 0-100（越界自动钳制） */
    percent: { type: Number, value: 0 },
    /** 是否显示右侧百分比文本 */
    showText: { type: Boolean, value: false },
    /** 轨道高度：sm（细条，页面级）/ md（默认，卡片内） */
    size: { type: String, value: 'md' },
    /** 色调：gradient（朱砂→鎏金，默认）/ accent（纯朱砂） */
    tone: { type: String, value: 'gradient' },
    /** 装饰性进度条对读屏隐藏 */
    decorative: { type: Boolean, value: false },
  },

  data: {
    /** 钳制后的百分比（0-100），供 wxml 直接消费 */
    clamped: 0,
  },

  observers: {
    percent(v: number) {
      const n = Number.isFinite(v) ? v : 0
      this.setData({ clamped: Math.max(0, Math.min(100, n)) })
    },
  },

  lifetimes: {
    attached() {
      const n = Number.isFinite(this.data.percent) ? this.data.percent : 0
      this.setData({ clamped: Math.max(0, Math.min(100, n)) })
    },
  },
})
