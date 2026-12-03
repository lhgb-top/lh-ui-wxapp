/**
 * lh-popconfirm —— 气泡确认框
 *
 * 结构对齐 share styles/popconfirm：触发器根 + 弹层（__main = 图标 + 标题 +
 * __actions 两个按钮 + __arrow）+ 页内透明遮罩。弹层走 root-portal +
 * 两帧异步度量（share computePosition），点击遮罩关闭但**不发 cancel**。
 */
import type { WxComponentOptions, WxComponentInstance } from '../../types/wx'
import {
  buildMaskStyle,
  buildPopperStyle,
  getPopconfirmClasses,
  getPopconfirmIcon,
  getPopconfirmPopperAriaAttrs,
  getPopconfirmTriggerAriaAttrs,
  getInitialPopperStyle,
  LH_POPCONFIRM_DEFAULTS,
} from './logic'
import type { LhPopconfirmProps } from './logic'
import { normalizePropsKeys } from '../../utils/props'
import { getWindowViewport, measurePageRect, measureRect } from '../../utils/measure'
import { nextLhZIndex } from '../../utils/overlay'
import { computePosition } from '@lh-ui/share/lib/core/shared/popper'
import type { LhPlacement } from '@lh-ui/share/lib/core/shared/popper'

interface LhPopconfirmInstance extends WxComponentInstance {
  triggerId: string
  panelId: string
  buildViewState(): void
  openPanel(): void
  closePanel(reason?: 'confirm' | 'cancel' | 'mask' | 'manual'): void
  positionPanel(): Promise<void>
}

/** 实例唯一 id 序号 */
let popconfirmSeq = 0

export function createLhPopconfirmOptions(): WxComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      title: { type: String, value: LH_POPCONFIRM_DEFAULTS.title },
      type: { type: String, value: LH_POPCONFIRM_DEFAULTS.type },
      placement: { type: String, value: LH_POPCONFIRM_DEFAULTS.placement },
      trigger: { type: String, value: LH_POPCONFIRM_DEFAULTS.trigger },
      visible: { type: Boolean, value: LH_POPCONFIRM_DEFAULTS.visible },
      disabled: { type: Boolean, value: LH_POPCONFIRM_DEFAULTS.disabled },
      'show-icon': { type: Boolean, value: LH_POPCONFIRM_DEFAULTS.showIcon },
      'confirm-text': { type: String, value: LH_POPCONFIRM_DEFAULTS.confirmText },
      'cancel-text': { type: String, value: LH_POPCONFIRM_DEFAULTS.cancelText },
      'popper-class': { type: String, value: LH_POPCONFIRM_DEFAULTS.popperClass },
    },

    data: {
      popperClasses: [] as string[],
      iconName: 'warning',
      innerVisible: false,
      popperStyle: getInitialPopperStyle(),
      maskStyle: '',
      portalZIndex: 0,
      actualPlacement: LH_POPCONFIRM_DEFAULTS.placement as LhPlacement,
      ariaExpanded: false,
      ariaHaspopup: 'true',
      ariaControls: '',
      ariaRole: getPopconfirmPopperAriaAttrs().role,
    },

    observers: {
      'type, placement, popper-class': function (this: LhPopconfirmInstance) {
        this.buildViewState()
      },
      visible(this: LhPopconfirmInstance, value: boolean) {
        if (Boolean(value) !== this.data.innerVisible) {
          if (value) this.openPanel()
          else this.closePanel('manual')
        }
      },
    },

    lifetimes: {
      attached(this: LhPopconfirmInstance) {
        popconfirmSeq += 1
        const seq = popconfirmSeq
        this.triggerId = `lh-popconfirm-trigger-${seq}`
        this.panelId = `lh-popconfirm-panel-${seq}`
        this.buildViewState()
      },
    },

    methods: {
      buildViewState(this: LhPopconfirmInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhPopconfirmProps
        this.setData({
          popperClasses: getPopconfirmClasses(props, this.data.actualPlacement as LhPlacement),
          iconName: getPopconfirmIcon(props.type),
        })
      },
      onTriggerTap(this: LhPopconfirmInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhPopconfirmProps
        if (props.disabled) return
        // manual 模式由受控 visible 驱动，点击不切换
        if (props.trigger === 'manual') return
        if (this.data.innerVisible) this.closePanel('cancel')
        else this.openPanel()
      },
      openPanel(this: LhPopconfirmInstance) {
        if (this.data.innerVisible) return
        const zIndex = nextLhZIndex()
        const aria = getPopconfirmTriggerAriaAttrs(true, this.panelId)
        this.setData(
          {
            innerVisible: true,
            popperStyle: getInitialPopperStyle(),
            maskStyle: buildMaskStyle(zIndex),
            portalZIndex: zIndex + 1,
            ariaExpanded: aria.expanded,
            ariaHaspopup: aria.haspopup,
            ariaControls: aria.controls,
          },
          () => {
            void this.positionPanel()
          },
        )
        this.triggerEvent('update:visible', { value: true })
        this.triggerEvent('show', {})
      },
      closePanel(this: LhPopconfirmInstance, reason: 'confirm' | 'cancel' | 'mask' | 'manual' = 'manual') {
        if (!this.data.innerVisible) return
        const aria = getPopconfirmTriggerAriaAttrs(false)
        this.setData({
          innerVisible: false,
          popperStyle: getInitialPopperStyle(),
          ariaExpanded: aria.expanded,
          ariaHaspopup: aria.haspopup,
          ariaControls: aria.controls,
        })
        this.triggerEvent('update:visible', { value: false })
        this.triggerEvent('hide', {})
        if (reason === 'confirm') this.triggerEvent('confirm', {})
        if (reason === 'cancel') this.triggerEvent('cancel', {})
      },
      async positionPanel(this: LhPopconfirmInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhPopconfirmProps
        const [trigger, panel] = await Promise.all([
          measureRect(this, `#${this.triggerId}`),
          measurePageRect(`#${this.panelId}`),
        ])
        if (!trigger || !panel) {
          console.error('[lh-popconfirm] 弹层度量失败，保持隐藏')
          return
        }
        const position = computePosition(trigger, panel, getWindowViewport(), {
          placement: props.placement,
        })
        this.setData({
          popperStyle: buildPopperStyle(position.top, position.left, Number(this.data.portalZIndex)),
          actualPlacement: position.placement,
        })
        this.buildViewState()
      },
      onMaskTap(this: LhPopconfirmInstance) {
        // 遮罩点击关闭但**不发 cancel**（对齐 uniapp 口径）
        this.closePanel('mask')
      },
      onConfirm(this: LhPopconfirmInstance) {
        this.closePanel('confirm')
      },
      onCancel(this: LhPopconfirmInstance) {
        this.closePanel('cancel')
      },
      noop() {},
    },
  }
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhPopconfirmOptions())
}
