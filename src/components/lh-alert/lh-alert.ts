/**
 * lh-alert —— 警告提示
 *
 * 结构对齐 share styles/alert：语义图标（iconfont）+ 内容（标题 + 描述）+
 * 关闭节点。可见性由组件内部 visible data 承载（closable 点击后内置隐藏，
 * 与 plus/uniapp 行为一致）。
 */
import type { WxComponentOptions, WxComponentInstance } from '../../types/wx'
import { getAlertClasses, getAlertIcon, getAlertRoleName, LH_ALERT_DEFAULTS } from './logic'
import type { LhAlertProps } from './logic'
import { normalizePropsKeys } from '../../utils/props'

/** 组件实例（追加本组件自定义方法） */
interface LhAlertInstance extends WxComponentInstance {
  buildViewState(props: LhAlertProps): Record<string, unknown>
}

export function createLhAlertOptions(): WxComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      type: { type: String, value: LH_ALERT_DEFAULTS.type },
      title: { type: String, value: LH_ALERT_DEFAULTS.title },
      closable: { type: Boolean, value: LH_ALERT_DEFAULTS.closable },
      'show-icon': { type: Boolean, value: LH_ALERT_DEFAULTS.showIcon },
      plain: { type: Boolean, value: LH_ALERT_DEFAULTS.plain },
      'close-label': { type: String, value: LH_ALERT_DEFAULTS.closeLabel },
    },

    data: {
      classes: [] as string[],
      visible: true,
      role: 'status',
      iconName: 'info',
    },

    observers: {
      'type, title, closable, show-icon, plain': function (this: LhAlertInstance) {
        this.setData(
          this.buildViewState(normalizePropsKeys(this.properties) as unknown as LhAlertProps),
        )
      },
    },

    lifetimes: {
      attached(this: LhAlertInstance) {
        this.setData(
          this.buildViewState(normalizePropsKeys(this.properties) as unknown as LhAlertProps),
        )
      },
    },

    methods: {
      buildViewState(props: LhAlertProps) {
        return {
          classes: getAlertClasses(props),
          role: getAlertRoleName(props),
          iconName: getAlertIcon(props),
        }
      },
      onClose(this: LhAlertInstance) {
        this.setData({ visible: false })
        this.triggerEvent('close', {})
      },
    },
  }
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhAlertOptions())
}
