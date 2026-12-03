/**
 * lh-backtop —— 返回顶部
 *
 * 结构对齐 share styles/backtop：固定定位容器 + 默认 iconfont 上箭头内容。
 * 显隐由 scrollTop prop 注入驱动；显隐过渡走阶段类 + setTimeout（MP 无
 * 可靠 transitionend）；回顶命令经事件契约或 wx.pageScrollTo 兜底
 * （backtop core 的 DOM 依赖函数端上不引）。
 *
 * 【aria】容器落 role="button" + aria-label（share locales backtop.label
 * 真源，logic getBackTopAriaLabel 展平；固定中文兜底）。
 */
import type { WxComponentOptions, WxComponentInstance } from '../../types/wx'
import {
  getBackTopAriaLabel,
  getBackTopClasses,
  getBackTopStyle,
  isBackTopVisibleState,
  LH_BACKTOP_DEFAULTS,
  LH_BACKTOP_SCROLLEND_DELAY,
  LH_BACKTOP_TRANSITION_MS,
} from './logic'
import type { LhBackTopProps } from './logic'
import { normalizePropsKeys } from '../../utils/props'

interface LhBackTopInstance extends WxComponentInstance {
  phaseTimer: ReturnType<typeof setTimeout> | null
  scrollEndTimer: ReturnType<typeof setTimeout> | null
  setPhase(phase: 'hidden' | 'enter' | 'visible' | 'leave'): void
}

export function createLhBackTopOptions(): WxComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      target: { type: String, value: LH_BACKTOP_DEFAULTS.target },
      'scroll-top': { type: Number, value: LH_BACKTOP_DEFAULTS.scrollTop },
      'visibility-height': { type: Number, value: LH_BACKTOP_DEFAULTS.visibilityHeight },
      right: { type: Number, value: LH_BACKTOP_DEFAULTS.right },
      bottom: { type: Number, value: LH_BACKTOP_DEFAULTS.bottom },
      smooth: { type: Boolean, value: LH_BACKTOP_DEFAULTS.smooth },
    },

    data: {
      classes: [] as string[],
      containerStyle: '',
      phase: 'hidden',
      ariaLabel: '',
    },

    observers: {
      'scroll-top, visibility-height': function (this: LhBackTopInstance, scrollTop: number) {
        const visible = isBackTopVisibleState(
          Number(scrollTop),
          Number((normalizePropsKeys(this.properties) as unknown as LhBackTopProps).visibilityHeight),
        )
        if (visible && this.data.phase === 'hidden') {
          this.setPhase('enter')
          this.phaseTimer = setTimeout(() => this.setPhase('visible'), LH_BACKTOP_TRANSITION_MS)
        } else if (!visible && (this.data.phase === 'visible' || this.data.phase === 'enter')) {
          this.setPhase('leave')
          this.phaseTimer = setTimeout(() => this.setPhase('hidden'), LH_BACKTOP_TRANSITION_MS)
        }
        // scrollend：滚动停止后防抖触发
        if (this.scrollEndTimer) clearTimeout(this.scrollEndTimer)
        this.scrollEndTimer = setTimeout(() => {
          this.triggerEvent('scrollend', { scrollTop: Number(scrollTop) })
          this.scrollEndTimer = null
        }, LH_BACKTOP_SCROLLEND_DELAY)
      },
      'right, bottom': function (this: LhBackTopInstance) {
        this.setData({
          containerStyle: getBackTopStyle(
            normalizePropsKeys(this.properties) as unknown as LhBackTopProps,
          ),
        })
      },
    },

    lifetimes: {
      attached(this: LhBackTopInstance) {
        this.phaseTimer = null
        this.scrollEndTimer = null
        this.setData({
          classes: getBackTopClasses(false, 'hidden'),
          containerStyle: getBackTopStyle(
            normalizePropsKeys(this.properties) as unknown as LhBackTopProps,
          ),
          ariaLabel: getBackTopAriaLabel(),
        })
      },
      detached(this: LhBackTopInstance) {
        if (this.phaseTimer) clearTimeout(this.phaseTimer)
        if (this.scrollEndTimer) clearTimeout(this.scrollEndTimer)
      },
    },

    methods: {
      setPhase(this: LhBackTopInstance, phase: 'hidden' | 'enter' | 'visible' | 'leave') {
        const visible = phase === 'enter' || phase === 'visible'
        this.setData({
          phase,
          classes: getBackTopClasses(visible, phase),
        })
      },
      /** 点击回顶：事件契约优先（绑 scroll-view 的 scroll-top），无 target 走页面级滚动 */
      onBackTopTap(this: LhBackTopInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhBackTopProps
        this.triggerEvent('click', {})
        if (props.target) {
          if (this.scrollEndTimer) clearTimeout(this.scrollEndTimer)
          this.triggerEvent('update:scrollTop', { value: 0 })
          return
        }
        if (typeof wx !== 'undefined' && typeof wx.pageScrollTo === 'function') {
          wx.pageScrollTo({ scrollTop: 0, duration: props.smooth ? 300 : 0 })
        }
      },
    },
  }
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhBackTopOptions())
}
