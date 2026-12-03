/**
 * lh-qrcode —— 微信小程序原生 Qrcode 二维码组件（新组件族批次 2 末件）
 *
 * 【形态】canvas 2d：小程序模板不支持 SVG（share qrcode styles 的 SVG
 * 形态面向 web 端），模块矩阵由 share core 的 encodeQrcode（自研纯 JS
 * 编码器，完整 ISO/IEC 18004 链路，零第三方依赖）产出后，经
 * drawQrcodeToCanvas 直接在 canvas 2d 上下文绘制。canvas 宽高 = size px。
 *
 * 【调度】attached 即产出类名 / 画布尺寸 / aria 视图数据（runtime-smoke
 * 口径）；ready 后经 SelectorQuery `.node()` 取 canvas 节点（参照
 * lh-chart / lh-circle-progress 取上下文方式：fields({ node, size }) →
 * dpr 后备存储 → getContext('2d') → ctx.scale(dpr)），随后重绘。属性变化
 * 经 observers 联动：视图状态立即重算，canvas 重绘按 wx.nextTick 合流
 * （首次或 size 变化时重建后备存储）。
 *
 * 【空态 / 异常降级】空 value 或编码超容量（encodeQrcode 抛错）时清空
 * 画布（clearRect）并告警，不阻塞渲染（组件层 try/catch 守卫）。
 *
 * 【契约】编码 / 绘制 / 归一全部消费 share core/qrcode 纯函数；无事件、
 * 纯受控。
 */
import type { WxComponentOptions, WxComponentInstance } from '../../types/wx'
import {
  buildDrawParams,
  clearQrcode,
  createLhQrcodeViewState,
  drawQrcode,
  type LhQrcodeViewState,
} from './logic'
import type { LhQrcodeProps } from './logic'
import { normalizePropsKeys } from '../../utils/props'
import { encodeQrcode } from '@lh-ui/share/lib/core/qrcode/logic'

/** 组件实例（追加本组件自定义字段与方法） */
interface LhQrcodeInstance extends WxComponentInstance {
  /** 画布节点 id（实例唯一，SelectorQuery 定位用） */
  canvasId: string
  /** canvas 节点与上下文（ready 后可用） */
  canvas: WxCanvasNode | null
  ctx: WxCanvasContext2D | null
  /** 最近一次初始化的画布 CSS 尺寸（size 变化时重建后备存储的判定依据） */
  canvasCssSize: number
  /** 渲染合流标记（observer 高频触发时按 nextTick 合并） */
  renderPending: boolean

  readProps(): LhQrcodeProps
  refresh(): void
  initCanvas(): void
  scheduleRender(): void
  renderQrcode(): void
}

/** 实例唯一 id 序号 */
let qrcodeSeq = 0

export function createLhQrcodeOptions(): WxComponentOptions {
  return {
    options: { multipleSlots: false, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      value: { type: String, value: '' },
      level: { type: String, value: 'M' },
      // type: null：允许数字与 null 透传（缺省走 logic 层默认值归一）
      version: { type: null, value: 0 },
      margin: { type: null, value: 4 },
      color: { type: String, value: '' },
      'bg-color': { type: String, value: '' },
      size: { type: null, value: 120 },
      label: { type: String, value: '' },
    },

    data: {
      classes: [] as string[],
      canvasSize: 120,
      ariaLabel: '',
    },

    lifetimes: {
      attached(this: LhQrcodeInstance) {
        this.canvasId = `lh-qrcode-${qrcodeSeq++}`
        this.canvas = null
        this.ctx = null
        this.canvasCssSize = 0
        this.renderPending = false
        // 首屏视图数据立即产出（画布尺寸 / aria），canvas 绘制走 ready
        this.refresh()
      },
      ready(this: LhQrcodeInstance) {
        this.initCanvas()
      },
    },

    observers: {
      'value, level, version, margin, color, bg-color, size, label':
        function (this: LhQrcodeInstance) {
          this.refresh()
          this.scheduleRender()
        },
    },

    methods: {
      readProps(this: LhQrcodeInstance): LhQrcodeProps {
        const props = normalizePropsKeys(this.properties) as Record<string, unknown>
        return {
          value: (props.value as string) ?? '',
          level: (props.level as LhQrcodeProps['level']) ?? 'M',
          version: (props.version as number | null) ?? null,
          margin: (props.margin as number | null) ?? null,
          color: (props.color as string) ?? '',
          bgColor: (props.bgColor as string) ?? '',
          size: (props.size as number | null) ?? null,
          label: (props.label as string) ?? '',
        }
      },

      refresh(this: LhQrcodeInstance): void {
        const props = this.readProps()
        const view: LhQrcodeViewState = createLhQrcodeViewState(props)
        this.setData(view)
      },

      /** 取 canvas 2d 节点（SelectorQuery .node()，对齐 lh-chart 口径） */
      initCanvas(this: LhQrcodeInstance) {
        const query = this.createSelectorQuery() as WxSelectorQuery
        query
          .select(`#${this.canvasId}`)
          .fields({ node: true, size: true }, (res) => {
            const node = (res?.[0] ?? res) as WxNodeFields | undefined
            const canvas = node?.node
            if (!canvas || node?.width == null) {
              console.warn('[lh-ui] lh-qrcode canvas 节点获取失败，二维码未渲染')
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
            this.renderQrcode()
          })
          .exec()
      },

      /** 渲染合流：observer 高频触发时按 nextTick 合并一次重绘 */
      scheduleRender(this: LhQrcodeInstance) {
        if (this.renderPending) return
        this.renderPending = true
        wx.nextTick(() => {
          this.renderPending = false
          // 首次渲染后 canvas 才存在；size 变化需重建后备存储（backing store）
          if (!this.ctx || this.data.canvasSize !== this.canvasCssSize) {
            this.initCanvas()
          } else {
            this.renderQrcode()
          }
        })
      },

      renderQrcode(this: LhQrcodeInstance): void {
        if (!this.ctx) return
        const params = buildDrawParams(this.readProps())
        // 空 value：空态，清空画布不编码
        if (!params.value) {
          clearQrcode(this.ctx, params.size)
          return
        }
        // 超容量等编码异常：try/catch 守卫降级空态，不阻塞渲染
        try {
          const matrix = encodeQrcode(params.value, {
            level: params.level,
            version: params.version,
            margin: params.margin,
          })
          drawQrcode(this.ctx, matrix, params)
        } catch (err) {
          console.warn(
            `[lh-ui] lh-qrcode 编码失败，已清空画布：${(err as Error)?.message ?? ''}`,
          )
          clearQrcode(this.ctx, params.size)
        }
      },
    },
  }
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhQrcodeOptions())
}
