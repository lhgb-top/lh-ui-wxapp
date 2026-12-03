/**
 * lh-popover —— 气泡弹出框
 *
 * 结构对齐 share styles/popover：触发器根 + 弹层（__title + __content +
 * __arrow，root-portal 承载，两帧异步度量）+ 页内透明遮罩。
 */
import type { WxComponentOptions, WxComponentInstance } from '../../types/wx'
import {
  buildMaskStyle,
  buildPopperStyle,
  getInitialPopperStyle,
  getPopoverClasses,
  getPopoverPopperAriaAttrs,
  getPopoverTriggerAriaAttrs,
  getPopoverWidthText,
  LH_POPOVER_DEFAULTS,
} from './logic'
import type { LhPopoverProps } from './logic'
import { normalizePropsKeys } from '../../utils/props'
import { getWindowViewport, measurePageRect, measureRect } from '../../utils/measure'
import { nextLhZIndex } from '../../utils/overlay'
import { computePosition } from '@lh-ui/share/lib/core/shared/popper'
import type { LhPlacement } from '@lh-ui/share/lib/core/shared/popper'

interface LhPopoverInstance extends WxComponentInstance {
  triggerId: string
  panelId: string
  buildViewState(): void
  openPanel(): void
  closePanel(): void
  positionPanel(): Promise<void>
}

/** 实例唯一 id 序号 */
let popoverSeq = 0

export function createLhPopoverOptions(): WxComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      placement: { type: String, value: LH_POPOVER_DEFAULTS.placement },
      trigger: { type: String, value: LH_POPOVER_DEFAULTS.trigger },
      width: { type: null, value: LH_POPOVER_DEFAULTS.width },
      title: { type: String, value: LH_POPOVER_DEFAULTS.title },
      visible: { type: Boolean, value: LH_POPOVER_DEFAULTS.visible },
      disabled: { type: Boolean, value: LH_POPOVER_DEFAULTS.disabled },
      arrow: { type: Boolean, value: LH_POPOVER_DEFAULTS.arrow },
      'popper-class': { type: String, value: LH_POPOVER_DEFAULTS.popperClass },
      'match-trigger-width': { type: Boolean, value: LH_POPOVER_DEFAULTS.matchTriggerWidth },
    },

    data: {
      popperClasses: [] as string[],
      innerVisible: false,
      popperStyle: getInitialPopperStyle(),
      widthStyle: '',
      maskStyle: '',
      portalZIndex: 0,
      actualPlacement: LH_POPOVER_DEFAULTS.placement as LhPlacement,
      ariaExpanded: false,
      ariaHaspopup: 'true',
      ariaControls: '',
      ariaRole: 'dialog',
      ariaLabelledby: '',
    },

    observers: {
      'placement, arrow, popper-class, width': function (this: LhPopoverInstance) {
        this.buildViewState()
      },
      visible(this: LhPopoverInstance, value: boolean) {
        if (Boolean(value) !== this.data.innerVisible) {
          if (value) this.openPanel()
          else this.closePanel()
        }
      },
    },

    lifetimes: {
      attached(this: LhPopoverInstance) {
        popoverSeq += 1
        const seq = popoverSeq
        this.triggerId = `lh-popover-trigger-${seq}`
        this.panelId = `lh-popover-panel-${seq}`
        this.buildViewState()
      },
    },

    methods: {
      buildViewState(this: LhPopoverInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhPopoverProps
        const popperAria = getPopoverPopperAriaAttrs(this.panelId, props.title ? `${this.panelId}-title` : undefined)
        this.setData({
          popperClasses: getPopoverClasses(props, this.data.actualPlacement as LhPlacement),
          widthStyle: getPopoverWidthText(props.width),
          ariaRole: popperAria.role,
          ariaLabelledby: popperAria.labelledby,
        })
      },
      onTriggerTap(this: LhPopoverInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhPopoverProps
        if (props.disabled || props.trigger === 'manual') return
        if (this.data.innerVisible) this.closePanel()
        else this.openPanel()
      },
      openPanel(this: LhPopoverInstance) {
        if (this.data.innerVisible) return
        const zIndex = nextLhZIndex()
        const aria = getPopoverTriggerAriaAttrs(true, this.panelId)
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
      closePanel(this: LhPopoverInstance) {
        if (!this.data.innerVisible) return
        const aria = getPopoverTriggerAriaAttrs(false)
        this.setData({
          innerVisible: false,
          popperStyle: getInitialPopperStyle(),
          ariaExpanded: aria.expanded,
          ariaHaspopup: aria.haspopup,
          ariaControls: aria.controls,
        })
        this.triggerEvent('update:visible', { value: false })
        this.triggerEvent('hide', {})
      },
      async positionPanel(this: LhPopoverInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhPopoverProps
        const [trigger, panel] = await Promise.all([
          measureRect(this, `#${this.triggerId}`),
          measurePageRect(`#${this.panelId}`),
        ])
        if (!trigger || !panel) {
          console.error('[lh-popover] 弹层度量失败，保持隐藏')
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
      onMaskTap(this: LhPopoverInstance) {
        this.closePanel()
      },
      noop() {},
    },
  }
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhPopoverOptions())
}
