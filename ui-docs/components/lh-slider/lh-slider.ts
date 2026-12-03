/**
 * lh-ui · 滑动条 Slider
 *
 * API 对齐 @lh-ui 家族契约（min/max/step/disabled/marks/event 名），按本端
 * 能力裁剪：单值滑块（不做 range 双滑块与右侧输入框）。事件分两路：
 *   - bind:dragging 拖动中实时上抛（页面可做即时预览，如阅读器字号）
 *   - bind:change  松手提交（受控回写 value 的时机）
 * 触控口径：点按轨道直接跳到最近步进值；拖拽会话开始时度量轨道几何并缓存。
 *
 * 无障碍：根节点 aria-role="slider" + aria-valuenow/min/max/valuetext
 * （valuetext 走当前值字符串，读屏直接播数值）。
 */

interface LhSliderMark {
  /** 刻度值 */
  value: number
  /** 刻度文案（国际化由调用方完成） */
  label: string
}

interface LhSliderData {
  /** 填充百分比（0-100） */
  percent: number
  /** 刻度标记（含位置，模板渲染用） */
  markViews: Array<{ label: string; left: string }>
  ariaValueNow: number
  ariaValueMin: number
  ariaValueMax: number
  dragging: boolean
}

/** 轨道几何缓存（实例字段，不进 data 避免渲染开销） */
const RECT_KEY = '_lhTrackRect'

Component({
  properties: {
    /** 当前值（受控：松手后由页面回写） */
    value: { type: Number, value: 0 },
    /** 最小值 */
    min: { type: Number, value: 0 },
    /** 最大值 */
    max: { type: Number, value: 100 },
    /** 步进（<=1 视为连续） */
    step: { type: Number, value: 1 },
    /** 禁用：吞掉全部触控 */
    disabled: { type: Boolean, value: false },
    /** 刻度标记（[{ value, label }]） */
    marks: { type: Array, value: [] },
    /** 无障碍标签 */
    ariaLabel: { type: String, value: '' },
  },

  data: {
    percent: 0,
    markViews: [],
    ariaValueNow: 0,
    ariaValueMin: 0,
    ariaValueMax: 100,
    dragging: false,
  } as LhSliderData,

  observers: {
    'value, min, max, step, marks'() {
      this.rebuild()
    },
  },

  lifetimes: {
    attached() {
      this.rebuild()
    },
  },

  methods: {
    /** 由受控 value 与值域重算填充与刻度位置 */
    rebuild(): void {
      const { value, min, max, marks } = this.properties as {
        value: number
        min: number
        max: number
        marks: LhSliderMark[]
      }
      const span = Math.max(max - min, 0)
      const clamped = Math.min(Math.max(value, min), max)
      const percent = span > 0 ? ((clamped - min) / span) * 100 : 0
      const markViews = (marks || []).map((m) => ({
        label: m.label,
        left: span > 0 ? `${Math.min(Math.max(((m.value - min) / span) * 100, 0), 100)}%` : '0%',
      }))
      this.setData({
        percent,
        markViews,
        ariaValueNow: clamped,
        ariaValueMin: min,
        ariaValueMax: max,
      })
    },

    /** 度量轨道几何（拖拽会话开始时调一次；命中缓存） */
    ensureRect(cb: (rect: { left: number; width: number }) => void): void {
      const cached = (this as unknown as Record<string, unknown>)[RECT_KEY] as
        | { left: number; width: number }
        | undefined
      if (cached && cached.width > 0) {
        cb(cached)
        return
      }
      const query = (this as any).createSelectorQuery()
      query
        .select('.lh-slider__track')
        .boundingClientRect((rect) => {
          if (rect && (rect as { width: number }).width > 0) {
            const r = { left: (rect as { left: number }).left, width: (rect as { width: number }).width }
            ;(this as unknown as Record<string, unknown>)[RECT_KEY] = r
            cb(r)
          }
        })
        .exec()
    },

    /** 触控点 → 按步进取整的值 */
    valueFromX(x: number, rect: { left: number; width: number }): number {
      const { min, max, step } = this.properties as { min: number; max: number; step: number }
      const span = Math.max(max - min, 0)
      const ratio = Math.min(Math.max((x - rect.left) / Math.max(rect.width, 1), 0), 1)
      let value = min + ratio * span
      if (step && step > 1) {
        value = min + Math.round((value - min) / step) * step
      }
      return Math.min(Math.max(value, min), max)
    },

    onTouchStart(e: WechatMiniprogram.TouchEvent): void {
      if (this.data.disabled) return
      const touch = e.touches[0]
      if (!touch) return
      this.setData({ dragging: true })
      this.ensureRect((rect) => {
        const value = this.valueFromX(touch.clientX, rect)
        const span = Math.max((this.properties as { max: number }).max - (this.properties as { min: number }).min, 0)
        const percent = span > 0 ? ((value - (this.properties as { min: number }).min) / span) * 100 : 0
        this.setData({ percent, ariaValueNow: value })
        this.triggerEvent('dragging', { value })
      })
    },

    onTouchMove(e: WechatMiniprogram.TouchEvent): void {
      if (this.data.disabled || !this.data.dragging) return
      const touch = e.touches[0]
      if (!touch) return
      const rect = (this as unknown as Record<string, unknown>)[RECT_KEY] as
        | { left: number; width: number }
        | undefined
      if (!rect) return
      const value = this.valueFromX(touch.clientX, rect)
      const span = Math.max((this.properties as { max: number }).max - (this.properties as { min: number }).min, 0)
      const percent = span > 0 ? ((value - (this.properties as { min: number }).min) / span) * 100 : 0
      this.setData({ percent, ariaValueNow: value })
      this.triggerEvent('dragging', { value })
    },

    onTouchEnd(): void {
      if (this.data.disabled || !this.data.dragging) return
      const { min, max } = this.properties as { min: number; max: number }
      const span = Math.max(max - min, 0)
      const value = min + (this.data.percent / 100) * span
      this.setData({ dragging: false })
      this.triggerEvent('change', { value })
    },
  },
})
