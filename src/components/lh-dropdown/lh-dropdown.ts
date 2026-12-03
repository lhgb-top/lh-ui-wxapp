/**
 * lh-dropdown —— 下拉菜单
 *
 * 结构对齐 share styles/dropdown：触发器根 + 弹层菜单（root-portal 承载，
 * 两帧异步度量对齐 share computePosition）+ 页内透明遮罩（点击外部关闭）。
 * 菜单项为 lh-dropdown-item（relations child，command 上抛）。
 *
 * 【aria】触发器落 aria-expanded + aria-haspopup="menu" + aria-controls
 * （share getDropdownTriggerAria 真源，logic 层展平）；菜单容器 aria-role="menu"。
 */
import type { WxComponentOptions, WxComponentInstance } from '../../types/wx'
import {
  buildMaskStyle,
  buildPopperStyle,
  getDropdownMenuClasses,
  getDropdownMenuStyleText,
  getDropdownTriggerAriaAttrs,
  getDropdownTriggerClasses,
  getInitialPopperStyle,
  LH_DROPDOWN_DEFAULTS,
} from './logic'
import type { LhDropdownProps } from './logic'
import { normalizePropsKeys } from '../../utils/props'
import { getWindowViewport, measurePageRect, measureRect } from '../../utils/measure'
import { nextLhZIndex, registerLhOverlay, unregisterLhOverlay } from '../../utils/overlay'
import { computePosition } from '@lh-ui/share/lib/core/shared/popper'
import type { LhPlacement } from '@lh-ui/share/lib/core/shared/popper'

interface LhDropdownInstance extends WxComponentInstance {
  overlayId: string
  openPanel(): void
  closePanel(): void
  positionPanel(): Promise<void>
  buildViewState(): void
}

/** 实例唯一 id 序号（页面内选择器唯一性） */
let dropdownSeq = 0

const ITEM_RELATION = '../lh-dropdown-item/lh-dropdown-item'

export function createLhDropdownOptions(): WxComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      trigger: { type: String, value: LH_DROPDOWN_DEFAULTS.trigger },
      placement: { type: String, value: LH_DROPDOWN_DEFAULTS.placement },
      visible: { type: Boolean, value: LH_DROPDOWN_DEFAULTS.visible },
      disabled: { type: Boolean, value: LH_DROPDOWN_DEFAULTS.disabled },
      'hide-on-click': { type: Boolean, value: LH_DROPDOWN_DEFAULTS.hideOnClick },
      'popper-class': { type: String, value: LH_DROPDOWN_DEFAULTS.popperClass },
      'max-height': { type: null, value: LH_DROPDOWN_DEFAULTS.maxHeight },
    },

    data: {
      classes: [] as string[],
      menuClasses: [] as string[],
      innerVisible: false,
      popperStyle: getInitialPopperStyle(),
      maskStyle: '',
      menuStyle: '',
      portalZIndex: 0,
      actualPlacement: LH_DROPDOWN_DEFAULTS.placement as LhPlacement,
      triggerId: '',
      panelId: '',
      ariaExpanded: false,
      ariaHaspopup: 'menu',
      ariaControls: '',
    },

    observers: {
      'trigger, placement, visible, disabled, hide-on-click, popper-class, max-height':
        function (this: LhDropdownInstance) {
          this.buildViewState()
        },
      visible(this: LhDropdownInstance, value: boolean) {
        // 受控 visible prop 变化同步内部显隐
        if (Boolean(value) !== this.data.innerVisible) {
          if (value) this.openPanel()
          else this.closePanel()
        }
      },
    },

    lifetimes: {
      attached(this: LhDropdownInstance) {
        dropdownSeq += 1
        const seq = dropdownSeq
        this.overlayId = `lh-dropdown-${seq}`
        this.setData({
          triggerId: `lh-dropdown-trigger-${seq}`,
          panelId: `lh-dropdown-panel-${seq}`,
        })
        this.buildViewState()
      },
      detached(this: LhDropdownInstance) {
        unregisterLhOverlay(this.overlayId)
      },
    },

    relations: {
      [ITEM_RELATION]: {
        type: 'child',
      },
    },

    methods: {
      buildViewState(this: LhDropdownInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhDropdownProps
        const aria = getDropdownTriggerAriaAttrs(
          Boolean(this.data.innerVisible),
          this.data.innerVisible ? String(this.data.panelId) : undefined,
        )
        this.setData({
          classes: getDropdownTriggerClasses(props.popperClass),
          menuClasses: getDropdownMenuClasses(
            this.data.actualPlacement as LhPlacement,
            props.popperClass,
          ),
          menuStyle: getDropdownMenuStyleText(props.maxHeight),
          ariaExpanded: aria.expanded,
          ariaHaspopup: aria.haspopup,
          ariaControls: aria.controls,
        })
      },
      /** 触发器点击：click / hover / focus 降级为点击切换 */
      onTriggerTap(this: LhDropdownInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhDropdownProps
        if (props.disabled) return
        if (this.data.innerVisible) this.closePanel()
        else this.openPanel()
      },
      /** 长按：contextmenu 触发的端内承载（双端一致） */
      onTriggerLongPress(this: LhDropdownInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhDropdownProps
        if (props.disabled || props.trigger !== 'contextmenu') return
        this.openPanel()
      },
      openPanel(this: LhDropdownInstance) {
        if (this.data.innerVisible) return
        const zIndex = nextLhZIndex()
        registerLhOverlay(this.overlayId)
        const aria = getDropdownTriggerAriaAttrs(true, String(this.data.panelId))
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
        this.triggerEvent('visible-change', { visible: true })
      },
      closePanel(this: LhDropdownInstance) {
        if (!this.data.innerVisible) return
        unregisterLhOverlay(this.overlayId)
        const aria = getDropdownTriggerAriaAttrs(false)
        this.setData({
          innerVisible: false,
          popperStyle: getInitialPopperStyle(),
          ariaExpanded: aria.expanded,
          ariaHaspopup: aria.haspopup,
          ariaControls: aria.controls,
        })
        this.triggerEvent('update:visible', { value: false })
        this.triggerEvent('visible-change', { visible: false })
      },
      async positionPanel(this: LhDropdownInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhDropdownProps
        const [trigger, panel] = await Promise.all([
          measureRect(this, `#${this.data.triggerId as string}`),
          measurePageRect(`#${this.data.panelId as string}`),
        ])
        if (!trigger || !panel) {
          console.error('[lh-dropdown] 菜单度量失败，保持隐藏')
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
      onMaskTap(this: LhDropdownInstance) {
        this.closePanel()
      },
      noop() {},
      /** 菜单项点击：command 上抛，hideOnClick 时自动关闭 */
      onItemCommand(this: LhDropdownInstance, command: unknown) {
        const props = normalizePropsKeys(this.properties) as unknown as LhDropdownProps
        this.triggerEvent('command', { command })
        if (props.hideOnClick) this.closePanel()
      },
    },
  }
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhDropdownOptions())
}
