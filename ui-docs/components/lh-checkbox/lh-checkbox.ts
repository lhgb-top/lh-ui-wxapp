/**
 * 风默文学 · 勾选框
 * 协议同意等场景；样式与 TOTP「信任此设备」一致：自绘方框 + lh-icon 对勾。
 * 文案走默认 slot（登录/注册页在 label 内嵌《用户协议》《隐私政策》链接，
 * 链接自身 catchtap 不会冒泡触发勾选）。
 */

Component({
  properties: {
    checked: { type: Boolean, value: false },
    ariaLabel: { type: String, value: '' },
  },
  methods: {
    onToggle() {
      this.triggerEvent('change', { checked: !this.data.checked })
    },
  },
})
