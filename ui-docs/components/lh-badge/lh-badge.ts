/**
 * 风默文学 · 徽标
 *
 * 包裹被标记内容（默认 slot），角标本体绝对定位于右上角。
 * 数值超 max 显示 `${max}+`；0 默认隐藏（showZero 开启才显示）。
 */

interface LhBadgeData {
  /** 展示文案：content > 封顶数字 > 原值 */
  displayValue: string
  /** 是否隐藏：显式 hidden，或数值 0 且未开 showZero 且非圆点 */
  isHidden: boolean
}

Component({
  properties: {
    /** 语义色：danger（默认，朱砂）/ primary / success / warning / info */
    type: { type: String, value: 'danger' },
    /** 角标值（数字超 max 显示 `${max}+`；字符串原样） */
    value: { type: null, value: '' },
    /** 数字封顶值（0 为不封顶） */
    max: { type: Number, value: 99 },
    /** 圆点形态（不展示数值） */
    isDot: { type: Boolean, value: false },
    /** 隐藏角标 */
    hidden: { type: Boolean, value: false },
    /** 数值为 0 时是否展示 */
    showZero: { type: Boolean, value: false },
    /** 自定义文案（优先于 value） */
    content: { type: String, value: '' },
  },

  data: {
    displayValue: '',
    isHidden: false,
  } as LhBadgeData,

  observers: {
    'type, value, max, isDot, hidden, showZero, content'() {
      this.computeView()
    },
  },

  lifetimes: {
    attached() {
      this.computeView()
    },
  },

  methods: {
    computeView() {
      const { content, value, max, hidden, showZero, isDot } = this.properties as {
        content: string
        value: string | number
        max: number
        hidden: boolean
        showZero: boolean
        isDot: boolean
      }
      const isZero = typeof value === 'number' && value === 0
      this.setData({
        displayValue: content || (typeof value === 'number' && max > 0 && value > max ? `${max}+` : String(value)),
        isHidden: hidden || (isZero && !showZero && !isDot),
      } as LhBadgeData)
    },
  },
})
