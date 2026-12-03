/**
 * 风默文学 · 按钮
 *
 * 交互通过 triggerEvent('tap') 上抛，与原生 bindtap 语义一致；
 * 根节点 catchtap 阻断原生 tap 冒泡（同名穿越组件边界会与 triggerEvent 双触发，
 * 且会绕过组件内 disabled 判定），页面 bind:tap 仅收一次自定义 tap 事件；
 * 禁用/加载中时吞掉点击，并把 aria-disabled 同步给读屏。
 */

Component({
  properties: {
    text: { type: String, value: '' },
    type: { type: String, value: 'primary' },
    size: { type: String, value: 'md' },
    block: { type: Boolean, value: false },
    disabled: { type: Boolean, value: false },
    loading: { type: Boolean, value: false },
    /** 无障碍标签：占位符不被读屏朗读，表单控件必须显式给 aria-label */
    ariaLabel: { type: String, value: '' },
  },

  methods: {
    onTap(e: WechatMiniprogram.TouchEvent) {
      if (this.data.disabled || this.data.loading) return
      this.triggerEvent('tap', e.detail)
    },
    noop() {
      /* 拦截触摸移动，避免按钮被当作可滚动区域 */
    },
  },
})
