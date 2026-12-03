/**
 * 风默文学 · 空态
 *
 * text / sealChar 默认值按当前语言兜底（common.empty）：
 * 未显式传值的调用处不再漏出硬编码中文；传值的调用处不受影响。
 */
import { lhT, lhGetLocale } from '../../core/i18n'

Component({
  properties: {
    text: { type: String, value: '' },
    description: { type: String, value: '' },
    actionText: { type: String, value: '' },
    sealChar: { type: String, value: '' },
  },

  lifetimes: {
    attached() {
      const patch: Record<string, string> = {}
      if (!this.data.text) patch.text = lhT('common.empty')
      if (!this.data.sealChar) {
        // 印章字：中文「空」，拉丁等语言用中立圆点（方块印格里放单字母过于空旷）
        patch.sealChar = lhGetLocale().startsWith('zh') ? '空' : '·'
      }
      if (Object.keys(patch).length) this.setData(patch)
    },
  },

  methods: {
    onAction() {
      this.triggerEvent('action')
    },
  },
})
