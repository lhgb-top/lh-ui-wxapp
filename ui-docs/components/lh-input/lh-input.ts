/**
 * 风默文学 · 输入框
 *
 * 受控组件：value 由外部传入，input 事件上抛 (value, field)，
 * 父页面负责写回 data —— 与原生 input 双向绑定的写法保持一致。
 */

import { lhT, lhI18nSubscribe } from '../../core/i18n'

Component({
  properties: {
    field: { type: String, value: '' },
    label: { type: String, value: '' },
    value: { type: String, value: '' },
    placeholder: { type: String, value: '' },
    type: { type: String, value: 'text' },
    password: { type: Boolean, value: false },
    clearable: { type: Boolean, value: false },
    disabled: { type: Boolean, value: false },
    maxlength: { type: Number, value: 140 },
    confirmType: { type: String, value: 'done' },
    suffixAction: { type: Boolean, value: false },
    suffixText: { type: String, value: '' },
    /** 前缀图标名（utils/icons.ts 图标集，如搜索框 'search'、密码框 'lock'） */
    prefixIcon: { type: String, value: '' },
    /** 窄屏（<768px）label 上置纵向布局：长 label 不再挤压输入区；≥768px 自动回行内 */
    stackNarrow: { type: Boolean, value: false },
    ariaLabel: { type: String, value: '' },
    t: { type: Object, value: {} },
  },

  data: {
    /** 清除按钮读屏文案：无人传 t.clear 时按当前语言取 common.clear（原硬编码兜底已删） */
    clearLabel: '',
  },

  lifetimes: {
    attached() {
      // 清除按钮读屏文案：订阅语言变更，已挂载组件切换语言也即时跟随
      const apply = (): void => {
        this.setData({ clearLabel: lhT('common.clear') })
      }
      apply()
      this._lhUnsubLocale = lhI18nSubscribe(apply)
    },
    detached() {
      this._lhUnsubLocale?.()
      this._lhUnsubLocale = null
    },
  },

  methods: {
    onInput(e: WechatMiniprogram.Input) {
      const value = e.detail.value
      this.triggerEvent('change', { field: this.data.field, value })
    },
    onConfirm(e: WechatMiniprogram.InputConfirm) {
      this.triggerEvent('confirm', { field: this.data.field, value: e.detail.value })
    },
    onClear() {
      this.triggerEvent('change', { field: this.data.field, value: '' })
    },
    onSuffix() {
      this.triggerEvent('suffix')
    },
  },
})
