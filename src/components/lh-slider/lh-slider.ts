/**
 * lh-slider —— 滑块
 *
 * 结构对齐 share styles/slider：轨道 + 填充段 + thumb（range 双滑块）
 * + 刻度层。touch 事件挂 thumb wrapper（MP 沿 touchstart 目标派发），
 * 拖拽会话开始时异步预热度量轨道（命中缓存），松手提交 change。
 *
 * 【aria】根节点落 role="slider" + aria-valuenow/min/max + aria-valuetext
 * （share getSliderThumbAria 真源，logic 层展平，见 logic.ts 登记）。
 */
import type { WxComponentOptions, WxComponentInstance } from '../../types/wx'
import {
  clampSliderValue,
  getSliderAriaAttrs,
  getSliderClasses,
  getSliderMarks,
  getSliderPercents,
  normalizeSliderValue,
  valueFromTouch,
} from './logic'
import type { LhSliderProps } from './logic'
import { normalizePropsKeys } from '../../utils/props'
import { measureRect } from '../../utils/measure'

interface LhSliderInstance extends WxComponentInstance {
  /** 当前拖拽会话的轨道几何（预热度量缓存） */
  trackRect: { left: number; width: number } | null
  /** 拖拽中的局部值（松手才提交） */
  localValue: number | [number, number] | null
  /** 拖拽中的 thumb 下标（range 双滑块） */
  activeThumb: number
  buildViewState(): void
  prewarmTrack(): Promise<void>
}

/** 轨道 id（组件内唯一） */
let sliderSeq = 0

export function createLhSliderOptions(): WxComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      'model-value': { type: null, value: null },
      min: { type: Number, value: 0 },
      max: { type: Number, value: 100 },
      step: { type: Number, value: 1 },
      disabled: { type: Boolean, value: false },
      range: { type: Boolean, value: false },
      'show-input': { type: Boolean, value: false },
      size: { type: String, value: '' },
      marks: { type: Object, value: null },
    },

    data: {
      classes: [] as string[],
      trackId: '',
      percents: [] as number[],
      fill: { left: 0, width: 0 },
      markList: [] as Array<{ label: string; value: number; left: string }>,
      // 本地拖拽镜像（拖动中不回写 model-value，松手提交）
      localPercents: [] as number[],
      ariaRole: 'slider',
      ariaValueNow: 0,
      ariaValueMin: 0,
      ariaValueMax: 100,
      ariaDisabled: false,
      ariaValueText: '',
    },

    observers: {
      'model-value, min, max, step, disabled, range, size, marks': function (
        this: LhSliderInstance,
      ) {
        this.localValue = null
        this.buildViewState()
      },
    },

    lifetimes: {
      attached(this: LhSliderInstance) {
        sliderSeq += 1
        this.trackRect = null
        this.localValue = null
        this.activeThumb = 0
        this.setData({ trackId: `lh-slider-track-${sliderSeq}` })
        this.buildViewState()
      },
    },

    methods: {
      buildViewState(this: LhSliderInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhSliderProps
        const ariaProps = { ...props, modelValue: this.localValue ?? props.modelValue }
        const percents = this.localValue
          ? getLocalPercents(this.localValue, props)
          : getSliderPercents(props)
        const fill = getLocalFill(props, percents)
        const aria = getSliderAriaAttrs(ariaProps)
        this.setData({
          classes: getSliderClasses(ariaProps),
          percents,
          fill,
          markList: getSliderMarks(props).map((mark) => ({
            label: mark.label,
            value: mark.value,
            left: `${clamp01((mark.value - props.min) / (props.max - props.min || 1)) * 100}%`,
          })),
          localPercents: percents,
          ariaRole: aria.role,
          ariaValueNow: aria.valueNow,
          ariaValueMin: aria.valueMin,
          ariaValueMax: aria.valueMax,
          ariaDisabled: aria.disabled,
          ariaValueText: aria.valueText,
        })
      },
      /** 拖拽会话开始：预热度量轨道（异步命中缓存） */
      async prewarmTrack(this: LhSliderInstance) {
        if (this.trackRect) return
        const rect = await measureRect(this, `#${this.data.trackId}`)
        if (rect) {
          this.trackRect = { left: rect.left, width: rect.width }
        }
      },
      onTouchStart(
        this: LhSliderInstance,
        event: { currentTarget?: { dataset?: { thumb?: number } } },
      ) {
        const props = normalizePropsKeys(this.properties) as unknown as LhSliderProps
        if (props.disabled) return
        const thumb = event.currentTarget?.dataset?.thumb ?? 0
        this.activeThumb = Number(thumb)
        this.localValue = (props.modelValue ?? null) as number | [number, number] | null
        void this.prewarmTrack()
      },
      onTouchMove(this: LhSliderInstance, event: { touches?: Array<{ clientX?: number }> }) {
        const props = normalizePropsKeys(this.properties) as unknown as LhSliderProps
        if (props.disabled) return
        if (!this.trackRect) return
        const clientX = event.touches?.[0]?.clientX
        if (typeof clientX !== 'number') return
        const offset = clientX - this.trackRect.left
        const next = clampSliderValue(
          valueFromTouch(offset, this.trackRect.width, props),
          props,
        )
        // 写本地镜像并广播（拖动中只 update:model-value，不触发 change）
        const values = normalizeSliderValue({
          ...props,
          modelValue: this.localValue ?? props.modelValue,
        })
        if (props.range) {
          const tuple = [...values] as [number, number]
          tuple[this.activeThumb] = next
          // 保证 start <= end
          const sorted: [number, number] =
            this.activeThumb === 0
              ? [Math.min(tuple[0], tuple[1]), tuple[1]]
              : [tuple[0], Math.max(tuple[0], tuple[1])]
          this.localValue = sorted
        } else {
          this.localValue = next
        }
        this.localValue = props.range
          ? (this.localValue as [number, number])
          : (this.localValue as number)
        this.triggerEvent('update:model-value', { value: this.localValue })
        this.buildViewState()
      },
      onTouchEnd(this: LhSliderInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhSliderProps
        if (props.disabled || this.localValue === null) return
        const submitted = this.localValue
        this.localValue = null
        this.triggerEvent('change', { value: submitted })
        this.buildViewState()
      },
      /** 点击轨道直接跳到最近吸附点 */
      async onTrackTap(this: LhSliderInstance, event: { detail?: { x?: number } }) {
        const props = normalizePropsKeys(this.properties) as unknown as LhSliderProps
        if (props.disabled) return
        await this.prewarmTrack()
        if (!this.trackRect) return
        const x = (event as { detail?: { x?: number } }).detail?.x
        if (typeof x !== 'number') return
        const next = clampSliderValue(
          valueFromTouch(x - this.trackRect.left, this.trackRect.width, props),
          props,
        )
        let submitted: number | [number, number]
        if (props.range) {
          // 点击位置更靠近哪一端就移动哪一个滑块
          const pct = this.trackRect.width > 0 ? (x - this.trackRect.left) / this.trackRect.width : 0
          const [a, b] = getSliderPercents(props)
          const tuple: [number, number] = [
            ...(normalizeSliderValue(props) as [number, number]),
          ]
          if (Math.abs(pct * 100 - a) <= Math.abs(pct * 100 - b)) tuple[0] = next
          else tuple[1] = next
          submitted = [Math.min(tuple[0], tuple[1]), Math.max(tuple[0], tuple[1])]
        } else {
          submitted = next
        }
        this.triggerEvent('update:model-value', { value: submitted })
        this.triggerEvent('change', { value: submitted })
        this.buildViewState()
      },
    },
  }
}

function clamp01(value: number) {
  return Math.min(1, Math.max(0, value))
}

/** 本地镜像的百分比序列 */
function getLocalPercents(
  localValue: number | [number, number] | null,
  props: LhSliderProps,
): number[] {
  if (localValue === null) return getSliderPercents(props)
  if (props.range) {
    const [a, b] = localValue as [number, number]
    return [percentOf(a, props), percentOf(b, props)]
  }
  return [percentOf(localValue as number, props)]
}

function percentOf(value: number, props: LhSliderProps): number {
  return props.min === props.max ? 0 : ((value - props.min) / (props.max - props.min)) * 100
}

function getLocalFill(
  props: LhSliderProps,
  percents: number[],
): { left: number; width: number } {
  if (props.range) {
    const [a, b] = percents
    return { left: Math.min(a, b), width: Math.abs(b - a) }
  }
  return { left: 0, width: percents[0] ?? 0 }
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhSliderOptions())
}
