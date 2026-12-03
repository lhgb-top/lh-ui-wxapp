/**
 * lh-ui · Chip 筛选芯片
 *
 * 横滚筛选行的胶囊选项（体裁/分类/状态筛选）。checked 受控，点击上抛 change，
 * 由父页面写回（受控语义同 lh-switch / lh-radio）。
 */

Component({
  properties: {
    /** 芯片文本 */
    text: { type: String, value: '' },
    /** 受控选中态 */
    checked: { type: Boolean, value: false },
    /** 禁用 */
    disabled: { type: Boolean, value: false },
    /** 尺寸：sm / md（默认） */
    size: { type: String, value: 'md' },
    /** 装饰性芯片对读屏隐藏 */
    decorative: { type: Boolean, value: false },
  },

  methods: {
    onTap() {
      const { disabled, checked } = this.data
      if (disabled) return
      this.triggerEvent('change', { checked: !checked })
    },
  },
})
