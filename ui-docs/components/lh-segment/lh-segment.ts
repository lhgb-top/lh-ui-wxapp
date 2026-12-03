/**
 * lh-ui · Segment 分段器
 *
 * 少量互斥选项的切换（主题切换、时间范围等）。active 受控，点击上抛 change，
 * 由父页面写回（受控语义同 lh-switch）。选项数建议 2-4 个，超出请改用 chip 横滚行。
 * 设计来源：design-preview/index.html 的 .seg（工作室主题切换器）。
 */

Component({
  properties: {
    /** 选项列表：label 为显示文案，value 为标识 */
    items: { type: Array, value: [] },
    /** 受控激活项 value */
    active: { type: String, value: '' },
    /** 禁用 */
    disabled: { type: Boolean, value: false },
    /** 尺寸：sm / md（默认） */
    size: { type: String, value: 'md' },
  },

  methods: {
    onTap(e: WechatMiniprogram.TouchEvent) {
      const { disabled, active } = this.data
      if (disabled) return
      const value = (e.currentTarget.dataset as { value: string }).value
      if (!value || value === active) return
      this.triggerEvent('change', { active: value })
    },
  },
})
