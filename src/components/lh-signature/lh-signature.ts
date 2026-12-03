/**
 * lh-signature —— 微信小程序原生 Signature 签名组件（新组件族批次 3）
 *
 * 【形态】canvas 2d：触控笔迹由 share core/signature 纯函数驱动——
 * touchmove 经 drawSmoothSegment 增量绘制（二次贝塞尔平滑），undo 走
 * 快照 + redrawSignature 整体重绘，橡皮擦经 globalCompositeOperation
 * destination-out 合成擦除。canvas 宽 100%、高 = height px（默认 200）。
 *
 * 【调度】attached 即产出类名 / 画布高度 / 空态 / aria 视图数据
 * （runtime-smoke 口径）；ready 后经 SelectorQuery `.node()` 取 canvas
 * 节点（与 lh-qrcode / lh-circle-progress 同口径：fields({ node, size,
 * rect }) → dpr 后备存储 → getContext('2d') → ctx.scale），同步取画布
 * 布局偏移（rect.left / rect.top，触点视口坐标 → 画布坐标换算用）。
 * 属性变化经 observers 联动：视图状态立即重算，canvas 重绘按
 * wx.nextTick 合流（首次或高度变化时重建后备存储）。
 *
 * 【事件】start / signing（detail: point {x, y}）/ end：笔迹阶段广播，
 * point 为画布坐标（逻辑像素）；toDataURL 异步导出经 triggerEvent
 * 'export' 传回 { url, tempFilePath }（wx.canvasToTempFilePath 回调，
 * 本仓既有命令式服务回调口径；导出失败告警不抛错）。
 *
 * 【方法】toDataURL(type?, quality?) / clear() / undo() / isEmpty()
 * （使用方经 selectComponent 调用）。
 *
 * 【契约】平滑 / 重绘 / 快照 / 空态 / 触点归一全部消费 share
 * core/signature 纯函数；无受控 prop，笔迹为组件内部态。
 */
import type { WxComponentOptions, WxComponentInstance } from '../../types/wx'
import {
  buildDrawParams,
  createLhSignatureViewState,
  drawSignatureSegment,
  pushEntryStroke,
  redrawSignature,
  toSignatureCanvasPoint,
  undoEntryStroke,
  type LhSignatureEntrySnapshot,
  type LhSignatureStrokeEntry,
  type LhSignatureViewState,
} from './logic'
import type { LhSignatureProps } from './logic'
import type { LhSignaturePoint, LhSignatureSnapshot } from '@lh-ui/share/lib/core/signature/types'
import { isSnapshotEmpty } from '@lh-ui/share/lib/core/signature/logic'
import { normalizePropsKeys } from '../../utils/props'

/** 组件实例（追加本组件自定义字段与方法） */
interface LhSignatureInstance extends WxComponentInstance {
  /** 画布节点 id（实例唯一，SelectorQuery 定位用） */
  canvasId: string
  /** canvas 节点与上下文（ready 后可用） */
  canvas: WxCanvasNode | null
  ctx: WxCanvasContext2D | null
  /** 最近一次初始化的画布 CSS 尺寸（height 变化时重建后备存储的判定依据） */
  canvasCssWidth: number
  canvasCssHeight: number
  /** 画布布局偏移（视口坐标 → 画布坐标换算用，ready 时度量） */
  canvasRect: { left: number; top: number }
  /** 笔迹快照（undo / 重绘的真源） */
  snapshot: LhSignatureEntrySnapshot
  /** 当前进行中的笔画点序列（touchstart → touchend） */
  currentStroke: LhSignaturePoint[]
  /** 是否正在绘制（touchstart 后 / touchend 前） */
  drawing: boolean
  /** 渲染合流标记（observer 高频触发时按 nextTick 合并） */
  renderPending: boolean

      readProps(): LhSignatureProps
      refresh(): void
      initCanvas(): void
      scheduleRender(): void
      renderSnapshot(): void
      canvasCssWidthOf(): number
  pointFromEvent(touch: { clientX?: number; clientY?: number }): LhSignaturePoint | null
  onTouchStart(event: { touches?: Array<{ clientX?: number; clientY?: number }> }): void
  onTouchMove(event: { touches?: Array<{ clientX?: number; clientY?: number }> }): void
  onTouchEnd(): void
  toDataURL(type?: string, quality?: number): void
  clear(): void
  undo(): void
  isEmpty(): boolean
}

/** 实例唯一 id 序号 */
let signatureSeq = 0

/** 空快照常量（clear / 初始态共用，避免字面量散落） */
const EMPTY_SNAPSHOT: LhSignatureEntrySnapshot = { strokes: [] }

export function createLhSignatureOptions(): WxComponentOptions {
  return {
    options: { multipleSlots: false, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      'pen-color': { type: String, value: '' },
      // type: null：允许数字与 null 透传（缺省走 logic 层默认值归一）
      'line-width': { type: null, value: 3 },
      'background-color': { type: String, value: '' },
      disabled: { type: Boolean, value: false },
      guideline: { type: Boolean, value: false },
      height: { type: null, value: 200 },
      eraser: { type: Boolean, value: false },
    },

    data: {
      classes: [] as string[],
      canvasHeight: 200,
      empty: true,
      ariaLabel: '',
    },

    lifetimes: {
      attached(this: LhSignatureInstance) {
        this.canvasId = `lh-signature-${signatureSeq++}`
        this.canvas = null
        this.ctx = null
        this.canvasCssWidth = 0
        this.canvasCssHeight = 0
        this.canvasRect = { left: 0, top: 0 }
        this.snapshot = EMPTY_SNAPSHOT
        this.currentStroke = []
        this.drawing = false
        this.renderPending = false
        // 首屏视图数据立即产出（画布高度 / 空态 / aria），canvas 绘制走 ready
        this.refresh()
      },
      ready(this: LhSignatureInstance) {
        this.initCanvas()
      },
    },

    observers: {
      'pen-color, line-width, background-color, disabled, guideline, height, eraser':
        function (this: LhSignatureInstance) {
          this.refresh()
          this.scheduleRender()
        },
    },

    methods: {
      readProps(this: LhSignatureInstance): LhSignatureProps {
        const props = normalizePropsKeys(this.properties) as Record<string, unknown>
        return {
          penColor: (props.penColor as string) ?? '',
          lineWidth: (props.lineWidth as number | null) ?? null,
          backgroundColor: (props.backgroundColor as string) ?? '',
          disabled: (props.disabled as boolean) ?? false,
          guideline: (props.guideline as boolean) ?? false,
          height: (props.height as number | null) ?? null,
          eraser: (props.eraser as boolean) ?? false,
        }
      },

      refresh(this: LhSignatureInstance): void {
        const view: LhSignatureViewState = createLhSignatureViewState(
          this.readProps(),
          this.snapshot,
          this.drawing,
        )
        this.setData(view)
      },

      /** 取 canvas 2d 节点（SelectorQuery .node()，对齐 lh-qrcode 口径，附 rect 度量） */
      initCanvas(this: LhSignatureInstance) {
        const query = this.createSelectorQuery() as WxSelectorQuery
        query
          .select(`#${this.canvasId}`)
          .fields({ node: true, size: true, rect: true }, (res) => {
            const node = (res?.[0] ?? res) as WxNodeFields | undefined
            const canvas = node?.node
            if (!canvas || node?.width == null) {
              console.warn('[lh-ui] lh-signature canvas 节点获取失败，签名未渲染')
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
            this.canvasCssWidth = node.width ?? 0
            this.canvasCssHeight = node.height ?? 0
            // 触点换算用的布局偏移（视口坐标系，与 touches[0].clientX/Y 同参照系）
            this.canvasRect = { left: node.left ?? 0, top: node.top ?? 0 }
            this.renderSnapshot()
          })
          .exec()
      },

      /** 渲染合流：observer 高频触发时按 nextTick 合并一次重绘 */
      scheduleRender(this: LhSignatureInstance) {
        if (this.renderPending) return
        this.renderPending = true
        wx.nextTick(() => {
          this.renderPending = false
          // 首次渲染后 canvas 才存在；height 变化需重建后备存储（backing store）
          if (!this.ctx || this.data.canvasHeight !== this.canvasCssHeight) {
            this.initCanvas()
          } else {
            this.renderSnapshot()
          }
        })
      },

      /** 快照整幅重绘（清空 → 底色 → 辅助线 → 逐笔回放） */
      renderSnapshot(this: LhSignatureInstance): void {
        if (!this.ctx) return
        const params = buildDrawParams(this.readProps())
        redrawSignature(
          this.ctx,
          this.canvasCssWidthOf(),
          this.canvasCssHeight,
          this.snapshot,
          params,
        )
      },

      /** 画布 CSS 宽度（100% 宽由父容器决定，布局度量缓存；未度量时取设备窗口宽兜底） */
      canvasCssWidthOf(this: LhSignatureInstance): number {
        if (this.canvasCssWidth > 0) return this.canvasCssWidth
        return (
          (typeof wx.getWindowInfo === 'function'
            ? wx.getWindowInfo().windowWidth
            : wx.getSystemInfoSync().windowWidth) ?? 0
        )
      },

      /** 触点视口坐标 → 画布坐标（无 touches[0] 或画布未就绪时返回 null） */
      pointFromEvent(
        this: LhSignatureInstance,
        touch: { clientX?: number; clientY?: number },
      ): LhSignaturePoint | null {
        if (!this.ctx) return null
        if (typeof touch.clientX !== 'number' || typeof touch.clientY !== 'number') return null
        return toSignatureCanvasPoint(
          touch.clientX,
          touch.clientY,
          this.canvasRect.left,
          this.canvasRect.top,
        )
      },

      onTouchStart(this: LhSignatureInstance, event: { touches?: Array<{ clientX?: number; clientY?: number }> }): void {
        const props = this.readProps()
        if (props.disabled) return
        const ctx = this.ctx
        if (!ctx) return
        const point = this.pointFromEvent(event.touches?.[0] ?? {})
        if (!point) return
        this.drawing = true
        this.currentStroke = [point]
        // 起笔点绘制（单点回放：drawStroke 退化 0.1px 线段，留下笔尖痕迹）
        drawSignatureSegment(ctx, buildDrawParams(props), point, point)
        this.refresh()
        this.triggerEvent('start', { point: { x: point.x, y: point.y } })
      },

      onTouchMove(this: LhSignatureInstance, event: { touches?: Array<{ clientX?: number; clientY?: number }> }): void {
        if (!this.drawing) return
        const props = this.readProps()
        if (props.disabled) return
        const ctx = this.ctx
        if (!ctx) return
        const point = this.pointFromEvent(event.touches?.[0] ?? {})
        if (!point) return
        const prev = this.currentStroke[this.currentStroke.length - 1]
        if (prev) drawSignatureSegment(ctx, buildDrawParams(props), prev, point)
        this.currentStroke.push(point)
        this.triggerEvent('signing', { point: { x: point.x, y: point.y } })
      },

      onTouchEnd(this: LhSignatureInstance, _event?: unknown): void {
        if (!this.drawing) return
        this.drawing = false
        const points = this.currentStroke
        this.currentStroke = []
        if (points.length > 0) {
          const entry: LhSignatureStrokeEntry = {
            points,
            // 橡皮擦模式下的笔画标记为擦除笔画，undo / 重绘时按合成模式回放
            eraser: buildDrawParams(this.readProps()).eraser,
          }
          this.snapshot = pushEntryStroke(this.snapshot, entry)
        }
        this.refresh()
        const last = points[points.length - 1]
        this.triggerEvent('end', { point: last ? { x: last.x, y: last.y } : undefined })
      },

      /**
       * 导出画布为临时图片（异步，经 selectComponent 调用）。
       *
       * canvas 2d 的导出走 wx.canvasToTempFilePath（小程序 canvas 2d
       * 节点没有同步 toDataURL，回调口径与本仓命令式服务一致）：
       * type 缺省 'image/png'，映射到平台的 'png' / 'jpg' fileType；
       * 导出结果经 triggerEvent 'export' 传回 { url, tempFilePath }，
       * 失败告警不抛错。canvas 未就绪时告警放弃。
       */
      toDataURL(this: LhSignatureInstance, type?: string, quality?: number): void {
        if (!this.canvas || !this.ctx) {
          console.warn('[lh-ui] lh-signature 画布未就绪，导出已取消')
          return
        }
        const fileType: 'png' | 'jpg' =
          type === 'image/jpeg' || type === 'image/jpg' ? 'jpg' : 'png'
        wx.canvasToTempFilePath({
          canvas: this.canvas,
          fileType,
          quality: typeof quality === 'number' ? quality : 1,
          success: (result) => {
            this.triggerEvent('export', { url: result.tempFilePath, tempFilePath: result.tempFilePath })
          },
          fail: (err) => {
            console.warn(`[lh-ui] lh-signature 导出失败：${err?.errMsg ?? ''}`)
          },
        })
      },

      /** 清空画布（经 selectComponent 调用）：快照清空 + 重绘空态 */
      clear(this: LhSignatureInstance): void {
        this.drawing = false
        this.currentStroke = []
        this.snapshot = EMPTY_SNAPSHOT
        this.renderSnapshot()
        this.refresh()
      },

      /** 撤销最后一笔（经 selectComponent 调用）：快照出栈 + 整体重绘 */
      undo(this: LhSignatureInstance): void {
        if (isSnapshotEmpty(this.snapshot as unknown as LhSignatureSnapshot)) return
        this.snapshot = undoEntryStroke(this.snapshot)
        this.renderSnapshot()
        this.refresh()
      },

      /** 画布是否为空（经 selectComponent 调用）：快照无笔画即为空态 */
      isEmpty(this: LhSignatureInstance): boolean {
        return isSnapshotEmpty(this.snapshot as unknown as LhSignatureSnapshot)
      },
    },
  }
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhSignatureOptions())
}
