/**
 * lh-barcode —— 微信小程序原生 Barcode 条形码组件（新组件族批次 4）
 *
 * 【形态】canvas 2d：小程序模板不支持 SVG（share barcode styles 的 SVG
 * 形态面向 web 端），模块位数组由 share core 的 encodeBarcode（CODE128
 * A/B/C 子集自动择优 / EAN-13 含校验位，标准数据自研实现，零第三方依赖）
 * 产出后，经 drawBarcodeToCanvas 直接在 canvas 2d 上下文绘制。画布宽度 =
 * 模块数 × cell（2px，整数模块宽保证条纹边缘清晰可扫描），高度 = 条高。
 *
 * 【调度】attached 即产出类名 / 画布尺寸 / 可读文字 / aria 视图数据；
 * ready 后经 SelectorQuery `.node()` 取 canvas 节点（对齐 lh-qrcode 口径：
 * fields({ node, size }) → dpr 后备存储 → getContext('2d') → ctx.scale(dpr)），
 * 随后重绘。属性变化经 observers 联动：视图状态立即重算，canvas 重绘按
 * wx.nextTick 合流（首次或宽度变化时重建后备存储）。
 *
 * 【空态 / 异常降级】空 value 或编码失败（CODE128 超 ASCII / EAN13 校验
 * 位不匹配）时清空画布（clearRect）并告警，不阻塞渲染（组件层
 * try/catch 守卫）。
 *
 * 【契约】编码 / 绘制 / 归一全部消费 share core/barcode 纯函数；无事件、
 * 纯受控。可读数字（showText）由模板 .lh-barcode__text 视图承载
 * （EAN13 为 13 位数字，CODE128 为原文）。
 */
import type { WxComponentOptions, WxComponentInstance } from '../../types/wx'
import {
  buildBarcodeDrawParams,
  clearBarcode,
  createLhBarcodeViewState,
  drawBarcode,
  type LhBarcodeViewState,
} from './logic'
import type { LhBarcodeProps } from './logic'
import { normalizePropsKeys } from '../../utils/props'
import { encodeBarcode } from '@lh-ui/share/lib/core/barcode/logic'

/** 组件实例（追加本组件自定义字段与方法） */
interface LhBarcodeInstance extends WxComponentInstance {
  /** 画布节点 id（实例唯一，SelectorQuery 定位用） */
  canvasId: string
  /** canvas 节点与上下文（ready 后可用） */
  canvas: WxCanvasNode | null
  ctx: WxCanvasContext2D | null
  /** 最近一次初始化的画布 CSS 宽度（宽度变化时重建后备存储的判定依据） */
  canvasCssWidth: number
  /** 渲染合流标记（observer 高频触发时按 nextTick 合并） */
  renderPending: boolean

  readProps(): LhBarcodeProps
  refresh(): void
  initCanvas(): void
  scheduleRender(): void
  renderBarcode(): void
}

/** 实例唯一 id 序号 */
let barcodeSeq = 0

export function createLhBarcodeOptions(): WxComponentOptions {
  return {
    options: { multipleSlots: false, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      value: { type: String, value: '' },
      type: { type: String, value: 'CODE128' },
      // type: null：允许数字与 null 透传（缺省走 logic 层默认值归一）
      height: { type: null, value: 64 },
      margin: { type: null, value: 10 },
      color: { type: String, value: '' },
      'bg-color': { type: String, value: '' },
      'show-text': { type: Boolean, value: false },
    },

    data: {
      classes: [] as string[],
      canvasWidth: 0,
      canvasHeight: 64,
      barcodeText: '',
      ariaLabel: '',
    },

    lifetimes: {
      attached(this: LhBarcodeInstance) {
        this.canvasId = `lh-barcode-${barcodeSeq++}`
        this.canvas = null
        this.ctx = null
        this.canvasCssWidth = 0
        this.renderPending = false
        // 首屏视图数据立即产出（画布尺寸 / 可读文字 / aria），canvas 绘制走 ready
        this.refresh()
      },
      ready(this: LhBarcodeInstance) {
        this.initCanvas()
      },
    },

    observers: {
      'value, type, height, margin, color, bg-color, show-text': function (this: LhBarcodeInstance) {
        this.refresh()
        this.scheduleRender()
      },
    },

    methods: {
      readProps(this: LhBarcodeInstance): LhBarcodeProps {
        const props = normalizePropsKeys(this.properties) as Record<string, unknown>
        return {
          value: (props.value as string) ?? '',
          type: (props.type as LhBarcodeProps['type']) ?? 'CODE128',
          height: (props.height as number | null) ?? null,
          margin: (props.margin as number | null) ?? null,
          color: (props.color as string) ?? '',
          bgColor: (props.bgColor as string) ?? '',
          showText: (props.showText as boolean) ?? false,
        }
      },

      refresh(this: LhBarcodeInstance): void {
        const props = this.readProps()
        const view: LhBarcodeViewState = createLhBarcodeViewState(props)
        this.setData(view)
      },

      /** 取 canvas 2d 节点（SelectorQuery .node()，对齐 lh-qrcode 口径） */
      initCanvas(this: LhBarcodeInstance) {
        const query = this.createSelectorQuery() as WxSelectorQuery
        query
          .select(`#${this.canvasId}`)
          .fields({ node: true, size: true }, (res) => {
            const node = (res?.[0] ?? res) as WxNodeFields | undefined
            const canvas = node?.node
            if (!canvas || node?.width == null) {
              console.warn('[lh-ui] lh-barcode canvas 节点获取失败，条形码未渲染')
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
            this.canvasCssWidth = node.width
            this.renderBarcode()
          })
          .exec()
      },

      /** 渲染合流：observer 高频触发时按 nextTick 合并一次重绘 */
      scheduleRender(this: LhBarcodeInstance) {
        if (this.renderPending) return
        this.renderPending = true
        wx.nextTick(() => {
          this.renderPending = false
          // 首次渲染后 canvas 才存在；宽度变化需重建后备存储（backing store）
          if (!this.ctx || this.data.canvasWidth !== this.canvasCssWidth) {
            this.initCanvas()
          } else {
            this.renderBarcode()
          }
        })
      },

      renderBarcode(this: LhBarcodeInstance): void {
        if (!this.ctx) return
        const params = buildBarcodeDrawParams(this.readProps())
        // 空 value：空态，清空画布不编码
        if (!params.value) {
          clearBarcode(this.ctx, { ...params, canvasWidth: this.data.canvasWidth as number })
          return
        }
        // 编码异常（超 ASCII / EAN13 校验失败）：try/catch 守卫降级空态，不阻塞渲染
        try {
          const result = encodeBarcode(params.value, {
            type: params.type,
            margin: params.margin,
          })
          drawBarcode(this.ctx, result, { ...params, canvasWidth: this.data.canvasWidth as number })
        } catch (err) {
          console.warn(
            `[lh-ui] lh-barcode 编码失败，已清空画布：${(err as Error)?.message ?? ''}`,
          )
          clearBarcode(this.ctx, { ...params, canvasWidth: this.data.canvasWidth as number })
        }
      },
    },
  }
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhBarcodeOptions())
}
