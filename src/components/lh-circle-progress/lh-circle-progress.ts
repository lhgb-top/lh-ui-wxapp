/**
 * lh-circle-progress —— 微信小程序原生 CircleProgress 进度环组件（新组件族批次 2）
 *
 * 【形态】canvas 2d：小程序模板不支持 SVG（share circle-progress 的 SVG
 * 形态面向 web 端），轨道圆 + 进度弧由 share core 的 drawCircleTrack /
 * drawCircleArc 直接在 canvas 2d 上下文绘制；环内文案用绝对定位 view
 * 覆盖（lh-circle-progress__text，文字天然清晰）。canvas 宽高 = size px。
 *
 * 【调度】attached 即产出文字 / 类名 / aria 视图数据（runtime-smoke 口径）；
 * ready 后经 SelectorQuery `.node()` 取 canvas 节点（参照 lh-chart 取上下文
 * 方式：fields({ node, size }) → dpr 后备存储 → getContext('2d') →
 * ctx.scale(dpr)），随后重绘。属性变化经 observers 联动：视图状态立即重算，
 * canvas 重绘按 wx.nextTick 合流（首次或 size 变化时重建后备存储）。
 *
 * 【契约】几何 / 角度 / 颜色归一 / 绘制 / 无障碍全部消费 share
 * core/circle-progress 纯函数；无事件、纯受控。format 为函数属性，
 * 小程序不支持，本端不实现（使用方自行覆盖 text 值）。
 */
import type { WxComponentOptions, WxComponentInstance } from '../../types/wx'
import {
  createLhCircleProgressViewState,
  drawCircleProgress,
  type LhCircleProgressViewState,
} from './logic'
import type { LhCircleProgressProps } from './logic'
import { normalizePropsKeys } from '../../utils/props'

/** 组件实例（追加本组件自定义字段与方法） */
interface LhCircleProgressInstance extends WxComponentInstance {
  /** 画布节点 id（实例唯一，SelectorQuery 定位用） */
  canvasId: string
  /** canvas 节点与上下文（ready 后可用） */
  canvas: WxCanvasNode | null
  ctx: WxCanvasContext2D | null
  /** 最近一次初始化的画布 CSS 尺寸（size 变化时重建后备存储的判定依据） */
  canvasCssSize: number
  /** 渲染合流标记（observer 高频触发时按 nextTick 合并） */
  renderPending: boolean

  readProps(): LhCircleProgressProps
  refresh(): void
  initCanvas(): void
  scheduleRender(): void
  renderCircle(): void
}

/** 实例唯一 id 序号 */
let circleProgressSeq = 0

export function createLhCircleProgressOptions(): WxComponentOptions {
  return {
    options: { multipleSlots: false, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      // type: null：允许数字与 null 透传（缺省走 logic 层默认值归一）
      'model-value': { type: null, value: 0 },
      size: { type: null, value: 120 },
      'stroke-width': { type: null, value: 6 },
      // type: null：单色字符串或渐变色数组两种形态原样透传给 logic 层归一
      color: { type: null, value: '' },
      'track-color': { type: String, value: '' },
      clockwise: { type: Boolean, value: true },
      'start-angle': { type: null, value: 0 },
      'show-text': { type: Boolean, value: true },
      // 函数属性占位（小程序不支持函数属性，本端不实现 format）
      format: { type: null, value: null },
      linecap: { type: String, value: 'round' },
      label: { type: String, value: '' },
    },

    data: {
      classes: [] as string[],
      text: '',
      ariaLabel: '',
      ariaValueNow: 0,
      canvasSize: 120,
    },

    lifetimes: {
      attached(this: LhCircleProgressInstance) {
        this.canvasId = `lh-circle-progress-${circleProgressSeq++}`
        this.canvas = null
        this.ctx = null
        this.canvasCssSize = 0
        this.renderPending = false
        // 首屏视图数据立即产出（文字 / 类名 / aria），canvas 绘制走 ready
        this.refresh()
      },
      ready(this: LhCircleProgressInstance) {
        this.initCanvas()
      },
    },

    observers: {
      'model-value, size, stroke-width, color, track-color, clockwise, start-angle, show-text, linecap, label':
        function (this: LhCircleProgressInstance) {
          this.refresh()
          this.scheduleRender()
        },
    },

    methods: {
      readProps(this: LhCircleProgressInstance): LhCircleProgressProps {
        const props = normalizePropsKeys(this.properties) as Record<string, unknown>
        return {
          modelValue: (props.modelValue as number | null) ?? 0,
          size: (props.size as number | null) ?? null,
          strokeWidth: (props.strokeWidth as number | null) ?? null,
          color: (props.color as string | string[]) ?? '',
          trackColor: (props.trackColor as string) || '',
          clockwise: (props.clockwise as boolean) ?? true,
          startAngle: (props.startAngle as number | null) ?? null,
          showText: (props.showText as boolean) ?? true,
          format: null,
          linecap: (props.linecap as LhCircleProgressProps['linecap']) ?? 'round',
          label: (props.label as string) || '',
        }
      },

      refresh(this: LhCircleProgressInstance): void {
        const props = this.readProps()
        const view: LhCircleProgressViewState = createLhCircleProgressViewState(props)
        this.setData(view)
      },

      /** 取 canvas 2d 节点（SelectorQuery .node()，对齐 lh-chart 口径） */
      initCanvas(this: LhCircleProgressInstance) {
        const query = this.createSelectorQuery() as WxSelectorQuery
        query
          .select(`#${this.canvasId}`)
          .fields({ node: true, size: true }, (res) => {
            const node = (res?.[0] ?? res) as WxNodeFields | undefined
            const canvas = node?.node
            if (!canvas || node?.width == null) {
              console.warn('[lh-ui] lh-circle-progress canvas 节点获取失败，进度环未渲染')
              return
            }
            const dpr =
              (typeof wx.getWindowInfo === 'function' ? wx.getWindowInfo().pixelRatio : undefined) ??
              wx.getSystemInfoSync().pixelRatio ??
              1
            canvas.width = node.width * dpr
            canvas.height = (node.height ?? 0) * dpr
            const ctx = canvas.getContext('2d')
            ctx.scale(dpr, dpr)
            this.canvas = canvas
            this.ctx = ctx
            this.canvasCssSize = node.width
            this.renderCircle()
          })
          .exec()
      },

      /** 渲染合流：observer 高频触发时按 nextTick 合并一次重绘 */
      scheduleRender(this: LhCircleProgressInstance) {
        if (this.renderPending) return
        this.renderPending = true
        wx.nextTick(() => {
          this.renderPending = false
          // 首次渲染后 canvas 才存在；size 变化需重建后备存储（backing store）
          if (!this.ctx || this.data.canvasSize !== this.canvasCssSize) {
            this.initCanvas()
          } else {
            this.renderCircle()
          }
        })
      },

      renderCircle(this: LhCircleProgressInstance): void {
        if (!this.ctx) return
        drawCircleProgress(this.ctx, this.readProps())
      },
    },
  }
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhCircleProgressOptions())
}
