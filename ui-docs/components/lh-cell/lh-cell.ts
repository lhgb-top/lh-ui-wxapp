/**
 * lh-ui · Cell 列表行
 *
 * 设置页/菜单页的通用行：左侧图标（朱砂 soft 圆底）+ 主标题 + 副标题，
 * 右侧自定义内容（默认 chevron 箭头）。点击上抛 tap（命名与 lh-card 一致）。
 * 设计来源：design-preview/index.html 的 .row（34px row-ic + 14px 标题 + 11px 描述 + ›）。
 */

Component({
  properties: {
    /** 主标题 */
    title: { type: String, value: '' },
    /** 副标题（描述文字，可选） */
    desc: { type: String, value: '' },
    /** 左侧图标名（LH_ICON_NAME）；空则不渲染图标槽 */
    icon: { type: String, value: '' },
    /** 图标色调：accent（朱砂 soft 圆底，默认）/ subtle（素色）/ none（不渲染底色） */
    iconTone: { type: String, value: 'accent' },
    /** 右侧是否显示 chevron 箭头（默认显示） */
    arrow: { type: Boolean, value: true },
    /** 禁用（置灰 + 不响应点击） */
    disabled: { type: Boolean, value: false },
  },

  methods: {
    onTap() {
      if (this.data.disabled) return
      this.triggerEvent('tap')
    },
  },
})
