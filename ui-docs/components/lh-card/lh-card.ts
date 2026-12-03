/**
 * 风默文学 · 卡片
 * 点击事件上抛，避免页面在 wxml 里写复杂的 catchtap 穿透。
 * 根节点 catchtap 阻断原生 tap 冒泡（同名穿越组件边界会与 triggerEvent 双触发），
 * 页面 bind:tap 仅收一次自定义 tap 事件。
 */
Component({
  properties: {
    elevated: { type: Boolean, value: false },
    padding: { type: String, value: 'default' },
    /** 抬升阴影档位（墨韵科技层级体系）：none 无阴影 / sm / md / lg 三档投影 */
    shadow: { type: String, value: 'none' },
  },
  methods: {
    onTap(e: WechatMiniprogram.TouchEvent) {
      this.triggerEvent('tap', e.detail)
    },
  },
})
