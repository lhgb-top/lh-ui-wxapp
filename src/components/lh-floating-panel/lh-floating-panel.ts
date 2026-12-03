/**
 * lh-floating-panel —— 微信小程序原生 FloatingPanel 悬浮面板组件（新组件族批次 3）
 *
 * 【形态】fixed 底部面板：root 节点 position: fixed 由 share styles
 * `.lh-floating-panel` 提供（bottom: 0 / left-right: 0），高度由内联
 * style 承载（吸附档位 px），拖拽中叠加 --dragging 关闭过渡跟手，
 * safe-area-inset-bottom 时叠加 --safe-area 底部留白。头部把手区
 * （lh-floating-panel__header，默认渲染 __handle；可经 header slot
 * 覆盖）与内容区（content-draggable 时）承载 touch 拖拽：跟手高度
 * 由 share computeDragHeight 换算（clamp 到锚点区间），松手经
 * resolveSnapIndex 吸附最近档位。
 *
 * 【调度】attached 度量视口高度（wx.getSystemInfoSync().windowHeight，
 * getWindowInfo 优先）并产出类名 / 面板高度 / aria 视图数据
 * （runtime-smoke 口径）；anchors / model-value / content-draggable /
 * safe-area-inset-bottom / disabled 变化经 observers 联动重算
 * （受控优先：外部 model-value 变化即重算面板高度）。拖拽为组件内部
 * 态，松手后回写受控 modelValue 并广播 change / heightChange。
 *
 * 【事件】update:model-value / change（detail: {index}）/
 * heightChange（detail: {height}）。
 *
 * 【契约】锚点换算 / 吸附 / 钳制 / 拖拽换算 / 档位取高 / 类名 / 无障碍
 * 标签 / props 契约归一全部消费 share core/floating-panel 纯函数。
 */
import type { WxComponentOptions, WxComponentInstance } from '../../types/wx'
import {
  buildAnchors,
  createLhFloatingPanelViewState,
  resolveSnap,
  type LhFloatingPanelViewState,
} from './logic'
import type { LhFloatingPanelProps } from './logic'
import type { LhFloatingPanelAnchor } from '@lh-ui/share/lib/core/floating-panel/types'
import { computeDragHeight } from '@lh-ui/share/lib/core/floating-panel/logic'
import { normalizePropsKeys } from '../../utils/props'
import { getWindowViewport } from '../../utils/measure'

/** 组件实例（追加本组件自定义字段与方法） */
interface LhFloatingPanelInstance extends WxComponentInstance {
  /** 视口高度 px（锚点百分比换算基准，attached 时度量） */
  viewportHeight: number
  /** 像素锚点（升序去重，logic 层 buildAnchors 产出） */
  pxAnchors: number[]
  /** 拖拽会话：起点指针 y（视口坐标） */
  dragStartY: number
  /** 拖拽会话：起点面板高度 px */
  dragStartHeight: number
  /** 是否正在拖拽（touchstart 后 / touchend 前） */
  dragging: boolean

  readProps(): LhFloatingPanelProps
  refresh(dragging?: boolean, dragHeight?: number): void
  resolveViewportHeight(): number
  onTouchStart(event: {
    touches?: Array<{ clientY?: number }>
    currentTarget?: { dataset?: Record<string, unknown> }
  }): void
  onTouchMove(event: { touches?: Array<{ clientY?: number }> }): void
  onTouchEnd(): void
  applySnap(index: number, height: number): void
}

export function createLhFloatingPanelOptions(): WxComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      // 默认 []：空列表在 logic 层 normalizeAnchors 回退默认 [60, '40%']
      anchors: { type: Array, value: [] },
      // type: null：允许数字与 null 透传（缺省走 logic 层归一）
      'model-value': { type: null, value: 0 },
      'content-draggable': { type: Boolean, value: true },
      'safe-area-inset-bottom': { type: Boolean, value: true },
      disabled: { type: Boolean, value: false },
    },

    data: {
      classes: [] as string[],
      panelHeight: 0,
      ariaLabel: '',
    },

    lifetimes: {
      attached(this: LhFloatingPanelInstance) {
        this.viewportHeight = this.resolveViewportHeight()
        this.pxAnchors = []
        this.dragStartY = 0
        this.dragStartHeight = 0
        this.dragging = false
        this.refresh()
      },
    },

    observers: {
      'anchors, model-value, content-draggable, safe-area-inset-bottom, disabled':
        function (this: LhFloatingPanelInstance) {
          // 受控优先：外部 model-value / anchors 变化即重算面板高度（静默，
          // change / heightChange 仅由用户拖拽松手产出）
          this.refresh()
        },
    },

    methods: {
      readProps(this: LhFloatingPanelInstance): LhFloatingPanelProps {
        const props = normalizePropsKeys(this.properties) as Record<string, unknown>
        return {
          anchors: (props.anchors as LhFloatingPanelAnchor[]) ?? [],
          modelValue: (props.modelValue as number | null) ?? null,
          contentDraggable: (props.contentDraggable as boolean) ?? true,
          safeAreaInsetBottom: (props.safeAreaInsetBottom as boolean) ?? true,
          disabled: (props.disabled as boolean) ?? false,
        }
      },

      refresh(this: LhFloatingPanelInstance, dragging = false, dragHeight?: number): void {
        const props = this.readProps()
        const anchors = buildAnchors(props, this.viewportHeight)
        this.pxAnchors = anchors.px
        const view: LhFloatingPanelViewState = createLhFloatingPanelViewState(
          props,
          anchors.px,
          { dragging, dragHeight },
        )
        this.setData(view)
      },

      /** 视口高度（getWindowInfo 优先、getSystemInfoSync 兜底、无 wx 运行时走假视口） */
      resolveViewportHeight(this: LhFloatingPanelInstance): number {
        return getWindowViewport().height
      },

      onTouchStart(
        this: LhFloatingPanelInstance,
        event: {
          touches?: Array<{ clientY?: number }>
          currentTarget?: { dataset?: Record<string, unknown> }
        },
      ): void {
        const props = this.readProps()
        if (props.disabled) return
        // 内容区拖拽由 content-draggable 门控（模板侧 wx:if 双分支）
        const zone = event.currentTarget?.dataset?.zone
        if (zone === 'content' && !props.contentDraggable) return
        const clientY = event.touches?.[0]?.clientY
        if (typeof clientY !== 'number') return
        this.dragging = true
        this.dragStartY = clientY
        this.dragStartHeight = this.data.panelHeight as number
        this.refresh(true, this.dragStartHeight)
      },

      onTouchMove(this: LhFloatingPanelInstance, event: { touches?: Array<{ clientY?: number }> }): void {
        if (!this.dragging) return
        const clientY = event.touches?.[0]?.clientY
        if (typeof clientY !== 'number') return
        // 跟手高度：起点高度 + 指针位移（下拖收低 / 上拖升高），钳制锚点区间
        const next = computeDragHeight(this.dragStartHeight, this.dragStartY, clientY, this.pxAnchors)
        this.refresh(true, next)
      },

      onTouchEnd(this: LhFloatingPanelInstance): void {
        if (!this.dragging) return
        this.dragging = false
        // 松手吸附最近档位：回写受控 modelValue 并广播 change / heightChange
        const snap = resolveSnap(this.data.panelHeight as number, this.pxAnchors)
        this.applySnap(snap.index, snap.height)
      },

      /**
       * 回写吸附档位（switch 同款 setData 回写口径）。
       *
       * 真实运行时 setData({'model-value': v}) 同步更新属性并触发 observers
       * 重算（此处静默重算，不再二次广播事件）；单测 FakeInstance 只写 data，
       * 显式以合并后 props 重算一次保证两端视图状态一致。
       */
      applySnap(this: LhFloatingPanelInstance, index: number, height: number): void {
        this.setData({ 'model-value': index, panelHeight: height })
        const view: LhFloatingPanelViewState = createLhFloatingPanelViewState(
          { ...this.readProps(), modelValue: index },
          this.pxAnchors,
        )
        this.setData(view)
        this.triggerEvent('update:model-value', { value: index })
        this.triggerEvent('change', { index })
        this.triggerEvent('heightChange', { height })
      },
    },
  }
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhFloatingPanelOptions())
}
