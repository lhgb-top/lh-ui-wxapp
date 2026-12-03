/**
 * lh-tooltip —— 文字提示
 *
 * 结构对齐 share styles/tooltip：触发器根（inline-block 收缩）+ 弹层
 * （__content text 节点 + __arrow，root-portal 承载）+ 页内透明遮罩。
 * 长按与点击走同一显隐守卫（touchstart 承载长按场景）。
 */
import type { WxComponentOptions, WxComponentInstance } from '../../types/wx'
import {
  buildMaskStyle,
  buildPopperStyle,
  getInitialPopperStyle,
  getTooltipClasses,
  getTooltipPopperAriaAttrs,
  getTooltipTriggerAriaAttrs,
  getTooltipTriggerStyle,
  LH_TOOLTIP_DEFAULTS,
} from './logic'
import type { LhTooltipProps } from './logic'
import { normalizePropsKeys } from '../../utils/props'
import { getWindowViewport, measurePageRect, measureRect } from '../../utils/measure'
import { nextLhZIndex } from '../../utils/overlay'
import { computePosition } from '@lh-ui/share/lib/core/shared/popper'
import type { LhPlacement } from '@lh-ui/share/lib/core/shared/popper'

interface LhTooltipInstance extends WxComponentInstance {
  triggerId: string
  panelId: string
  buildViewData(props: LhTooltipProps): { popperClasses: string[] }
  buildViewState(): void
  openPanel(): void
  closePanel(): void
  positionPanel(): Promise<void>
}

/** 实例唯一 id 序号 */
let tooltipSeq = 0

export function createLhTooltipOptions(): WxComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      content: { type: String, value: LH_TOOLTIP_DEFAULTS.content },
      placement: { type: String, value: LH_TOOLTIP_DEFAULTS.placement },
      trigger: { type: String, value: LH_TOOLTIP_DEFAULTS.trigger },
      'max-width': { type: null, value: LH_TOOLTIP_DEFAULTS.maxWidth },
      disabled: { type: Boolean, value: LH_TOOLTIP_DEFAULTS.disabled },
      'popper-class': { type: String, value: LH_TOOLTIP_DEFAULTS.popperClass },
    },

    data: {
      triggerStyle: 'display: inline-block;',
      popperClasses: [] as string[],
      innerVisible: false,
      popperStyle: getInitialPopperStyle(),
      maskStyle: '',
      portalZIndex: 0,
      actualPlacement: LH_TOOLTIP_DEFAULTS.placement as LhPlacement,
      ariaDescribedby: '',
      ariaRole: getTooltipPopperAriaAttrs().role,
    },

    observers: {
      'placement, max-width, disabled': function (this: LhTooltipInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhTooltipProps
        this.setData({
          triggerStyle: getTooltipTriggerStyle(props.maxWidth),
          ...this.buildViewData(props),
        })
      },
    },

    lifetimes: {
      attached(this: LhTooltipInstance) {
        tooltipSeq += 1
        const seq = tooltipSeq
        this.triggerId = `lh-tooltip-trigger-${seq}`
        this.panelId = `lh-tooltip-panel-${seq}`
        const props = normalizePropsKeys(this.properties) as unknown as LhTooltipProps
        this.setData({
          triggerStyle: getTooltipTriggerStyle(props.maxWidth),
          ...this.buildViewData(props),
        })
      },
    },

    methods: {
      buildViewData(props: LhTooltipProps) {
        return {
          popperClasses: getTooltipClasses(props, this.data.actualPlacement as LhPlacement),
        }
      },
      buildViewState(this: LhTooltipInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhTooltipProps
        this.setData(this.buildViewData(props))
      },
      onTriggerTap(this: LhTooltipInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhTooltipProps
        if (props.disabled || props.trigger === 'manual') return
        // 点击与长按（touchstart）共用同一守卫
        if (this.data.innerVisible) this.closePanel()
        else this.openPanel()
      },
      openPanel(this: LhTooltipInstance) {
        if (this.data.innerVisible) return
        const zIndex = nextLhZIndex()
        const aria = getTooltipTriggerAriaAttrs(this.panelId)
        this.setData(
          {
            innerVisible: true,
            popperStyle: getInitialPopperStyle(),
            maskStyle: buildMaskStyle(zIndex),
            portalZIndex: zIndex + 1,
            ariaDescribedby: aria.describedby,
          },
          () => {
            void this.positionPanel()
          },
        )
        this.triggerEvent('visible-change', { visible: true })
      },
      closePanel(this: LhTooltipInstance) {
        if (!this.data.innerVisible) return
        const aria = getTooltipTriggerAriaAttrs()
        this.setData({
          innerVisible: false,
          popperStyle: getInitialPopperStyle(),
          ariaDescribedby: aria.describedby,
        })
        this.triggerEvent('visible-change', { visible: false })
      },
      async positionPanel(this: LhTooltipInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhTooltipProps
        const [trigger, panel] = await Promise.all([
          measureRect(this, `#${this.triggerId}`),
          measurePageRect(`#${this.panelId}`),
        ])
        if (!trigger || !panel) {
          console.error('[lh-tooltip] 弹层度量失败，保持隐藏')
          return
        }
        const position = computePosition(trigger, panel, getWindowViewport(), {
          placement: props.placement,
          gap: 4,
        })
        this.setData({
          popperStyle: buildPopperStyle(position.top, position.left, Number(this.data.portalZIndex)),
          actualPlacement: position.placement,
        })
        this.buildViewState()
      },
      onMaskTap(this: LhTooltipInstance) {
        this.closePanel()
      },
      noop() {},
    },
  }
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhTooltipOptions())
}
