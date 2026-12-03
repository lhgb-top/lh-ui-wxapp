/**
 * 风默文学 · 单选框
 *
 * 自绘圆圈（内置 radio 样式不可控）；选中规则：modelValue 用 Object.is
 * 等于该项 value。切换上抛 change（detail.value），父页面写回 modelValue。
 */

Component({
  properties: {
    /** 该项的值 */
    value: { type: null, value: null },
    /** 标签文案 */
    label: { type: String, value: '' },
    /** 禁用 */
    disabled: { type: Boolean, value: false },
    /** 当前选中值（page 层透传，多个 radio 共用同一 modelValue） */
    modelValue: { type: null, value: null },
    /** 无障碍标签（空则读 label） */
    ariaLabel: { type: String, value: '' },
  },

  data: {
    selected: false,
  },

  observers: {
    'value, modelValue'() {
      this.setData({ selected: Object.is(this.data.modelValue, this.data.value) })
    },
  },

  lifetimes: {
    attached() {
      this.setData({ selected: Object.is(this.data.modelValue, this.data.value) })
    },
  },

  methods: {
    onTap() {
      if (this.data.disabled || this.data.selected) return
      this.triggerEvent('change', { value: this.data.value })
    },
    noop() {
      /* 拦截触摸移动 */
    },
  },
})
