/**
 * lh-dialog —— 微信小程序原生 Dialog 组件
 *
 * 【契约】props 与各端对齐：visible / title / width / top / lockScroll /
 * closeOnClickModal（closeOnPressEscape 端上无 ESC，声明但忽略）/ position；
 * 事件 close / open。
 * 滚动穿透：遮罩与弹层 catchtouchmove 拦截（小程序无 position:fixed 父级
 * 滚动穿透问题的 DOM 解法）。
 *
 * 【aria】弹层根节点落 role="dialog" + aria-modal + aria-label
 * （share getDialogAria 真源，logic 层展平，见 logic.ts 登记）。
 */
import type { WxComponentOptions, WxComponentInstance } from '../../types/wx'
import {
  canDialogClose,
  getDialogAriaAttrs,
  getDialogClasses,
  getDialogContentStyle,
  LH_DIALOG_DEFAULTS,
} from './logic'
import type { LhDialogProps } from './logic'
import { normalizePropsKeys } from '../../utils/props'

/** 组件实例（追加本组件自定义方法） */
interface LhDialogInstance extends WxComponentInstance {
  buildViewState(props: LhDialogProps): Record<string, unknown>
}

export function createLhDialogOptions(): WxComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      visible: { type: Boolean, value: LH_DIALOG_DEFAULTS.visible },
      title: { type: String, value: LH_DIALOG_DEFAULTS.title },
      width: { type: null, value: LH_DIALOG_DEFAULTS.width },
      top: { type: String, value: '' },
      'lock-scroll': { type: Boolean, value: LH_DIALOG_DEFAULTS.lockScroll },
      'close-on-click-modal': { type: Boolean, value: LH_DIALOG_DEFAULTS.closeOnClickModal },
      'close-on-press-escape': { type: Boolean, value: LH_DIALOG_DEFAULTS.closeOnPressEscape },
      position: { type: String, value: LH_DIALOG_DEFAULTS.position },
      'z-index': { type: null, value: LH_DIALOG_DEFAULTS.zIndex },
    },

    data: {
      classes: [] as string[],
      contentStyle: '',
      // 上一次 visible 值：识别 false→true 的出现时机以触发 open 事件
      prevVisible: false,
      ariaRole: 'dialog',
      ariaModal: true,
      ariaLabel: '',
    },

    observers: {
      'visible, title, width, top, lock-scroll, close-on-click-modal, close-on-press-escape, position, z-index':
        function (this: LhDialogInstance) {
          this.setData(this.buildViewState(normalizePropsKeys(this.properties) as unknown as LhDialogProps))
        },
      // open 事件单独观察 visible 边沿（与 uniapp 端 emit('open') 时机对齐）
      visible: function (this: LhDialogInstance, value: boolean) {
        const prev = Boolean(this.data.prevVisible)
        if (value && !prev) {
          this.setData({ prevVisible: true })
          this.triggerEvent('open', {})
        } else if (!value && prev) {
          this.setData({ prevVisible: false })
        }
      },
    },

    lifetimes: {
      attached(this: LhDialogInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhDialogProps
        this.setData({ ...this.buildViewState(props), prevVisible: props.visible })
      },
    },

    methods: {
      buildViewState(props: LhDialogProps) {
        const aria = getDialogAriaAttrs(props)
        return {
          classes: getDialogClasses(props),
          contentStyle: getDialogContentStyle(props),
          ariaRole: aria.role,
          ariaModal: aria.modal,
          ariaLabel: aria.label,
        }
      },
      onModalClick(this: LhDialogInstance) {
        if (canDialogClose(normalizePropsKeys(this.properties) as unknown as LhDialogProps, 'modalClick')) {
          this.triggerEvent('close', { reason: 'modalClick' })
        }
      },
      // 遮罩与弹层 catchtouchmove 拦截滚动穿透（无 DOM 解法时的端惯例）
      noop() {},
      onClose(this: LhDialogInstance) {
        this.triggerEvent('close', { reason: 'close' })
      },
    },
  }
}


// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhDialogOptions())
}
