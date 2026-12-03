/**
 * lh-drawer —— 抽屉
 *
 * 结构对齐 share styles/drawer：全屏根（fixed，面板按方向滑入）+ 遮罩
 * （maskClosable 门控）+ 面板（__panel + 方向修饰，尺寸内联）+ 头/体/尾。
 * 弹层承载走 lh-root-portal；进出过渡走阶段类 + setTimeout 状态机。
 *
 * 【aria】面板根节点落 role="dialog" + aria-modal + aria-label
 * （share getDrawerAria 真源，logic 层展平，见 logic.ts 登记）。
 */
import type { WxComponentOptions, WxComponentInstance } from '../../types/wx'
import {
  canDrawerCloseBy,
  getDrawerAriaAttrs,
  getDrawerClasses,
  getDrawerPanelStyleText,
  LH_DRAWER_DEFAULTS,
  LH_DRAWER_TRANSITION_MS,
} from './logic'
import type { LhDrawerProps } from './logic'
import { normalizePropsKeys } from '../../utils/props'

interface LhDrawerInstance extends WxComponentInstance {
  phaseTimer: ReturnType<typeof setTimeout> | null
  prevVisible: boolean
  buildViewState(): void
  enter(): void
  leave(): void
}

export function createLhDrawerOptions(): WxComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      'model-value': { type: Boolean, value: LH_DRAWER_DEFAULTS.modelValue },
      title: { type: String, value: LH_DRAWER_DEFAULTS.title },
      direction: { type: String, value: LH_DRAWER_DEFAULTS.direction },
      size: { type: null, value: LH_DRAWER_DEFAULTS.size },
      'mask-closable': { type: Boolean, value: LH_DRAWER_DEFAULTS.maskClosable },
      'show-close': { type: Boolean, value: LH_DRAWER_DEFAULTS.showClose },
      'lock-scroll': { type: Boolean, value: LH_DRAWER_DEFAULTS.lockScroll },
      'close-on-esc': { type: Boolean, value: LH_DRAWER_DEFAULTS.closeOnEsc },
    },

    data: {
      classes: [] as string[],
      panelStyle: '',
      phase: 'idle',
      // 渲染门：model-value 打开后保持渲染直到离场过渡结束
      rendered: false,
      ariaRole: 'dialog',
      ariaModal: true,
      ariaLabel: '',
    },

    observers: {
      'model-value': function (this: LhDrawerInstance, value: boolean) {
        const prev = Boolean(this.data.prevVisible)
        if (value && !prev) {
          this.setData({ prevVisible: true })
          this.enter()
          this.triggerEvent('open', {})
        } else if (!value && prev) {
          this.setData({ prevVisible: false })
          this.leave()
        }
      },
      'title, direction, size': function (this: LhDrawerInstance) {
        this.buildViewState()
      },
    },

    lifetimes: {
      attached(this: LhDrawerInstance) {
        this.phaseTimer = null
        const props = normalizePropsKeys(this.properties) as unknown as LhDrawerProps
        this.setData({
          prevVisible: props.modelValue,
          rendered: props.modelValue,
        })
        this.buildViewState()
      },
      detached(this: LhDrawerInstance) {
        if (this.phaseTimer) clearTimeout(this.phaseTimer)
      },
    },

    methods: {
      buildViewState(this: LhDrawerInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhDrawerProps
        const aria = getDrawerAriaAttrs(props)
        this.setData({
          classes: getDrawerClasses(props, String(this.data.phase)),
          panelStyle: getDrawerPanelStyleText(props),
          ariaRole: aria.role,
          ariaModal: aria.modal,
          ariaLabel: aria.label,
        })
      },
      enter(this: LhDrawerInstance) {
        // 两帧：先以 enter-from 渲染起始态，再切 enter 让过渡生效
        this.setData({ rendered: true, phase: 'enter-from' })
        this.buildViewState()
        setTimeout(() => {
          if (this.data.phase === 'enter-from') {
            this.setData({ phase: 'enter' })
            this.buildViewState()
          }
        }, 16)
      },
      leave(this: LhDrawerInstance) {
        this.setData({ phase: 'leave' })
        this.buildViewState()
        this.phaseTimer = setTimeout(() => {
          this.setData({ phase: 'idle', rendered: false })
        }, LH_DRAWER_TRANSITION_MS)
      },
      onMaskTap(this: LhDrawerInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhDrawerProps
        if (canDrawerCloseBy(props, 'maskClick')) {
          this.triggerEvent('update:model-value', { value: false })
          this.triggerEvent('close', { reason: 'maskClick' })
        }
      },
      onCloseTap(this: LhDrawerInstance) {
        this.triggerEvent('update:model-value', { value: false })
        this.triggerEvent('close', { reason: 'closeButton' })
      },
      noop() {},
    },
  }
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhDrawerOptions())
}
