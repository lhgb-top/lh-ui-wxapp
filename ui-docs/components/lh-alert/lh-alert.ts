/**
 * lh-ui · 警告提示 Alert
 *
 * API 对齐 @lh-ui 家族契约（type / title / closable / showIcon / plain），
 * 视觉走墨韵令牌：纸面卡片 + 左侧语义朱砂条，四语义色由 --lh-accent-* 承载。
 * closable 点击后组件内置隐藏并上抛 close 事件（与家族各端行为一致）。
 * 语义图标：info→info-circle、success→circle-check、warning→bell、error→x。
 */

import { LH_ICON_NAME } from '../../core/icons'

type LhAlertType = 'info' | 'success' | 'warning' | 'error'

interface LhAlertData {
  visible: boolean
  /** 语义图标名（LH_ICON_NAME 常量表） */
  iconName: string
  /** 无障碍角色：error/warning 用 alert，info/success 用 status */
  role: string
}

/** type → 语义图标 */
const TYPE_ICON: Record<LhAlertType, string> = {
  info: LH_ICON_NAME.infoCircle,
  success: LH_ICON_NAME.circleCheck,
  warning: LH_ICON_NAME.bell,
  error: LH_ICON_NAME.x,
}

/** type → 无障碍角色 */
const TYPE_ROLE: Record<LhAlertType, string> = {
  info: 'status',
  success: 'status',
  warning: 'alert',
  error: 'alert',
}

Component({
  properties: {
    /** 语义类型 */
    type: { type: String, value: 'info' },
    /** 标题（加粗单行；描述走默认插槽） */
    title: { type: String, value: '' },
    /** 可关闭：点击关闭按钮内置隐藏并触发 close */
    closable: { type: Boolean, value: false },
    /** 显示语义图标 */
    showIcon: { type: Boolean, value: true },
    /** 朴素样式：描边款，无浅色填充底 */
    plain: { type: Boolean, value: false },
    /** 关闭按钮读屏文案（不传时按语言兜底 common.close） */
    ariaLabel: { type: String, value: '' },
  },

  data: {
    visible: true,
    iconName: LH_ICON_NAME.infoCircle,
    role: 'status',
  } as LhAlertData,

  observers: {
    type(type: string) {
      const t = (['info', 'success', 'warning', 'error'].includes(type) ? type : 'info') as LhAlertType
      this.setData({ iconName: TYPE_ICON[t], role: TYPE_ROLE[t] })
    },
  },

  methods: {
    onClose() {
      this.setData({ visible: false })
      this.triggerEvent('close', { type: this.properties.type })
    },
  },
})
