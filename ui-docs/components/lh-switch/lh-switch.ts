/**
 * 风默文学 · 开关
 *
 * 自绘 view（内置 <switch> 样式难统一）；checked 受控，切换上抛 change
 * 由父页面写回。加载态用 CSS border 环旋转（lh-decorative 归零动效）。
 */

Component({
  properties: {
    /** 受控选中态 */
    checked: { type: Boolean, value: false },
    /** 禁用 */
    disabled: { type: Boolean, value: false },
    /** 加载中（禁点击，展示旋转指示） */
    loading: { type: Boolean, value: false },
    /** 尺寸：sm / md（默认）/ lg */
    size: { type: String, value: 'md' },
    /** 开启文案 */
    activeText: { type: String, value: '' },
    /** 关闭文案 */
    inactiveText: { type: String, value: '' },
  },

  methods: {
    onToggle() {
      const { disabled, loading, checked } = this.data
      if (disabled || loading) return
      this.triggerEvent('change', { checked: !checked })
    },
    noop() {
      /* 拦截触摸移动 */
    },
  },
})
