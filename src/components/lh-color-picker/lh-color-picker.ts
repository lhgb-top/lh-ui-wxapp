/**
 * lh-color-picker —— 颜色选择器
 *
 * 触发器 + root-portal 面板（饱和度板 + 色相 / 透明度滑杆 + predefine +
 * hex/rgb 输入）。颜色换算 / 类名全部走 share core 纯函数；拖拽与
 * uniapp MP 分支同构（touch 三事件 + 度量缓存换算）。
 *
 * 【aria】触发器 role=button + aria-expanded + aria-label + aria-disabled；
 * 饱和度板 / 色相 / 透明度滑杆 role=slider + aria-valuemin /
 * aria-valuemax / aria-valuenow（端侧口径对齐 uniapp，logic 层展平；
 * 可达名称走 share locales colorPicker.* 真源）。
 */
import type { WxComponentOptions, WxComponentInstance } from '../../types/wx'
import {
  applyPointerToHsv,
  buildMaskStyle,
  buildPointerStyle,
  buildPopperStyle,
  buildPredefineSwatches,
  buildSaturationStyle,
  buildThumbStyle,
  formatFromHsv,
  getColorPickerAlphaAriaLabel,
  getColorPickerAriaLabel,
  getColorPickerClasses,
  getColorPickerHueAriaLabel,
  getColorPickerInputAriaLabel,
  getColorPickerTriggerAria,
  getInitialPopperStyle,
  hsvFromModelValue,
  LH_COLOR_PICKER_DEFAULTS,
  parseToHsv,
} from './logic'
import type { LhColorDragAxis, LhColorPickerProps } from './logic'
import type { LhColorHsv } from '@lh-ui/share/lib/core/color-picker/types'
import { normalizePropsKeys } from '../../utils/props'
import { getWindowViewport, measurePageRect, measureRect } from '../../utils/measure'
import { nextLhZIndex } from '../../utils/overlay'
import { computePosition } from '@lh-ui/share/lib/core/shared/popper'

interface LhColorPickerInstance extends WxComponentInstance {
  triggerId: string
  panelId: string
  saturationId: string
  sliderId: string
  alphaSliderId: string
  dragging: LhColorDragAxis | null
  dragRect: { left: number; top: number; width: number; height: number } | null
  buildViewState(): void
  openPanel(): void
  closePanel(): void
  positionPanel(): Promise<void>
  applyDrag(axis: LhColorDragAxis, point: { x: number; y: number } | null): Promise<void>
  emitColor(): void
  commitDraft(): void
}

/** 实例唯一 id 序号 */
let colorPickerSeq = 0

export function createLhColorPickerOptions(): WxComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      'model-value': { type: String, value: LH_COLOR_PICKER_DEFAULTS.modelValue },
      format: { type: String, value: LH_COLOR_PICKER_DEFAULTS.format },
      'show-alpha': { type: Boolean, value: LH_COLOR_PICKER_DEFAULTS.showAlpha },
      predefine: { type: Array, value: LH_COLOR_PICKER_DEFAULTS.predefine },
      size: { type: String, value: LH_COLOR_PICKER_DEFAULTS.size },
      disabled: { type: Boolean, value: LH_COLOR_PICKER_DEFAULTS.disabled },
      clearable: { type: Boolean, value: LH_COLOR_PICKER_DEFAULTS.clearable },
      placeholder: { type: String, value: LH_COLOR_PICKER_DEFAULTS.placeholder },
    },

    data: {
      classes: [] as string[],
      displayValue: '',
      hsv: { h: 0, s: 1, v: 1, a: 1 } as LhColorHsv,
      showAlpha: false,
      panelVisible: false,
      saturationStyle: '',
      pointerStyle: '',
      hueThumbStyle: '',
      alphaThumbStyle: '',
      predefineSwatches: [] as Array<{ color: string }>,
      inputDraft: '',
      popperStyle: getInitialPopperStyle(),
      maskStyle: '',
      portalZIndex: 0,
      // 触发器 aria（端侧口径，对齐 uniapp）
      triggerAriaRole: 'button',
      triggerAriaExpanded: false,
      triggerAriaDisabled: false,
      triggerAriaLabel: '',
      // 滑杆 aria（role=slider + 值域 / 当前值，可达名称走 share locales）
      saturationAriaLabel: '',
      saturationAriaValueNow: 100,
      hueAriaLabel: '',
      hueAriaValueNow: 0,
      alphaAriaLabel: '',
      alphaAriaValueNow: 100,
      inputAriaLabel: '',
    },

    observers: {
      'model-value, format, size, disabled, clearable, placeholder, show-alpha, predefine':
        function (this: LhColorPickerInstance) {
          this.buildViewState()
        },
    },

    lifetimes: {
      attached(this: LhColorPickerInstance) {
        colorPickerSeq += 1
        const seq = colorPickerSeq
        this.triggerId = `lh-color-picker-trigger-${seq}`
        this.panelId = `lh-color-picker-panel-${seq}`
        this.saturationId = `lh-color-picker-saturation-${seq}`
        this.sliderId = `lh-color-picker-hue-${seq}`
        this.alphaSliderId = `lh-color-picker-alpha-${seq}`
        this.dragging = null
        this.dragRect = null
        this.buildViewState()
      },
    },

    methods: {
      buildViewState(this: LhColorPickerInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhColorPickerProps
        const hsv = this.data.panelVisible
          ? (this.data.hsv as LhColorHsv)
          : hsvFromModelValue(props.modelValue)
        const triggerAria = getColorPickerTriggerAria(
          Boolean(this.data.panelVisible),
          props.disabled,
        )
        this.setData({
          classes: getColorPickerClasses(
            props,
            Boolean(this.data.panelVisible),
            !!props.modelValue,
          ),
          displayValue: props.modelValue,
          hsv,
          showAlpha: props.showAlpha,
          saturationStyle: buildSaturationStyle(hsv),
          pointerStyle: buildPointerStyle(hsv),
          hueThumbStyle: buildThumbStyle(hsv.h / 360),
          alphaThumbStyle: buildThumbStyle(hsv.a),
          predefineSwatches: buildPredefineSwatches(props.predefine),
          inputDraft: props.modelValue,
          triggerAriaRole: triggerAria.role,
          triggerAriaExpanded: triggerAria.expanded,
          triggerAriaDisabled: triggerAria.disabled,
          triggerAriaLabel: getColorPickerAriaLabel(),
          saturationAriaLabel: getColorPickerInputAriaLabel(),
          saturationAriaValueNow: Math.round(hsv.s * 100),
          hueAriaLabel: getColorPickerHueAriaLabel(),
          hueAriaValueNow: Math.round(hsv.h),
          alphaAriaLabel: getColorPickerAlphaAriaLabel(),
          alphaAriaValueNow: Math.round(hsv.a * 100),
          inputAriaLabel: getColorPickerInputAriaLabel(),
        })
      },
      onTriggerTap(this: LhColorPickerInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhColorPickerProps
        if (props.disabled) return
        if (this.data.panelVisible) this.closePanel()
        else this.openPanel()
      },
      openPanel(this: LhColorPickerInstance) {
        if (this.data.panelVisible) return
        const props = normalizePropsKeys(this.properties) as unknown as LhColorPickerProps
        const zIndex = nextLhZIndex()
        this.setData(
          {
            panelVisible: true,
            hsv: hsvFromModelValue(props.modelValue),
            popperStyle: getInitialPopperStyle(),
            maskStyle: buildMaskStyle(zIndex),
            portalZIndex: zIndex + 1,
          },
          () => {
            this.buildViewState()
            void this.positionPanel()
          },
        )
        this.triggerEvent('visible-change', { visible: true })
      },
      closePanel(this: LhColorPickerInstance) {
        if (!this.data.panelVisible) return
        this.setData({ panelVisible: false, popperStyle: getInitialPopperStyle() }, () => {
          // 同步触发器 aria-expanded=false（buildViewState 按新态展平）
          this.buildViewState()
        })
        this.triggerEvent('visible-change', { visible: false })
      },
      async positionPanel(this: LhColorPickerInstance) {
        const [trigger, panel] = await Promise.all([
          measureRect(this, `#${this.triggerId}`),
          measurePageRect(`#${this.panelId}`),
        ])
        if (!trigger || !panel) {
          console.error('[lh-color-picker] 面板度量失败，保持隐藏')
          this.closePanel()
          return
        }
        const position = computePosition(trigger, panel, getWindowViewport(), {
          placement: 'bottom-start',
        })
        this.setData({
          popperStyle: buildPopperStyle(position.top, position.left, Number(this.data.portalZIndex)),
        })
      },
      onMaskTap(this: LhColorPickerInstance) {
        this.closePanel()
      },
      noop() {},
      /** ── 拖拽（uniapp MP 分支同构）──────────────────────────── */
      onDragStart(
        this: LhColorPickerInstance,
        event: { currentTarget?: { dataset?: { axis?: string } } },
      ) {
        const props = normalizePropsKeys(this.properties) as unknown as LhColorPickerProps
        if (props.disabled) return
        const axis = event.currentTarget?.dataset?.axis as LhColorDragAxis | undefined
        if (axis !== 'saturation' && axis !== 'hue' && axis !== 'alpha') return
        this.dragging = axis
        this.dragRect = null
        this.applyDrag(axis, null)
      },
      onDragMove(
        this: LhColorPickerInstance,
        event: { touches?: Array<{ clientX?: number; clientY?: number }> },
      ) {
        if (!this.dragging) return
        const touch = event.touches?.[0]
        if (!touch || typeof touch.clientX !== 'number') return
        this.applyDrag(this.dragging, { x: touch.clientX, y: touch.clientY ?? 0 })
      },
      onDragEnd(this: LhColorPickerInstance) {
        this.dragging = null
        this.dragRect = null
      },
      /** 度量缓存 + 换算提交（point 为 null 时仅预热度量） */
      async applyDrag(
        this: LhColorPickerInstance,
        axis: LhColorDragAxis,
        point: { x: number; y: number } | null,
      ) {
        if (!this.dragRect) {
          const selector =
            axis === 'saturation'
              ? `#${this.saturationId}`
              : axis === 'hue'
                ? `#${this.sliderId}`
                : `#${this.alphaSliderId}`
          // 面板在 root-portal：组件作用域优先，页面级兜底
          const rect =
            (await measureRect(this, selector)) ?? (await measurePageRect(selector))
          if (!rect || rect.width <= 0) return
          this.dragRect = rect
        }
        if (!point) return
        const hsv = applyPointerToHsv(
          this.data.hsv as LhColorHsv,
          axis,
          point,
          this.dragRect,
        )
        this.setData({ hsv }, () => this.emitColor())
      },
      /** ── 提交（拖拽实时 / 输入两步 / 色块直选）──────────────── */
      emitColor(this: LhColorPickerInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhColorPickerProps
        const value = formatFromHsv(this.data.hsv as LhColorHsv, props.format)
        this.setData({
          saturationStyle: buildSaturationStyle(this.data.hsv as LhColorHsv),
          pointerStyle: buildPointerStyle(this.data.hsv as LhColorHsv),
          hueThumbStyle: buildThumbStyle((this.data.hsv as LhColorHsv).h / 360),
          alphaThumbStyle: buildThumbStyle((this.data.hsv as LhColorHsv).a),
          displayValue: value,
          inputDraft: value,
        })
        this.triggerEvent('update:model-value', { value })
        this.triggerEvent('change', { value })
      },
      onInput(this: LhColorPickerInstance, event: { detail?: { value?: string } }) {
        this.setData({ inputDraft: event.detail?.value ?? '' })
      },
      onConfirm(this: LhColorPickerInstance) {
        this.commitDraft()
      },
      onBlur(this: LhColorPickerInstance) {
        this.commitDraft()
      },
      commitDraft(this: LhColorPickerInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhColorPickerProps
        if (props.disabled) return
        const hsv = parseToHsv(String(this.data.inputDraft ?? ''))
        if (!hsv) {
          // 非法输入回退当前值（输入草稿两步提交口径）
          this.setData({ inputDraft: this.data.displayValue })
          return
        }
        this.setData({ hsv }, () => this.emitColor())
      },
      onPredefineTap(
        this: LhColorPickerInstance,
        event: { currentTarget?: { dataset?: { color?: string } } },
      ) {
        const props = normalizePropsKeys(this.properties) as unknown as LhColorPickerProps
        if (props.disabled) return
        const color = event.currentTarget?.dataset?.color
        if (!color) return
        const hsv = parseToHsv(color)
        if (!hsv) return
        this.setData({ hsv }, () => this.emitColor())
      },
      onClearTap(this: LhColorPickerInstance) {
        this.triggerEvent('update:model-value', { value: '' })
        this.triggerEvent('change', { value: '' })
        this.triggerEvent('clear', {})
        this.buildViewState()
      },
    },
  }
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhColorPickerOptions())
}
