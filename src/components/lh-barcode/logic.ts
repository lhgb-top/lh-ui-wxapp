/**
 * lh-barcode 组件逻辑胶水（引 share core/barcode 纯函数）
 *
 * 【契约】share `core/barcode` 是跨端真源：编码器（encodeBarcode：
 * CODE128 A/B/C 子集自动择优 + 加权和 mod 103 校验位 + 起始 / 终止符；
 * EAN-13 12 位补校验位 / 13 位校验、L/G/R 三套编码 + 首位奇偶结构表，
 * 标准数据自研实现，零第三方依赖）、可编码校验（canEncodeCode128 /
 * canEncodeEan13）、canvas 2d 绘制（drawBarcodeToCanvas）、props 归一
 * （resolveBarcodeProps）、暗模块统计（countBarcodeDarkModules）全部
 * 在 share logic。本层只做两件事：① 消费端 props → 视图状态（类名 /
 * 画布尺寸 / 可读文字 / 无障碍标签，wxml 无法调函数，由 setData 直传
 * 模板渲染）；② canvas 绘制调度——按模块数 × cell 换算画布宽度，
 * 底色铺面后把模块位交给 share 绘制函数；空态（空 value）与编码异常
 * （超 ASCII / EAN13 校验失败）清空画布。
 *
 * 【端内降级】小程序模板不支持 SVG（share barcode styles 的 SVG 形态
 * 面向 web 端），本端用 `<canvas type="2d">` + share 绘制函数；canvas
 * 不能消费 var(--lh-*) token 字符串，color / bg-color 未传时回退与
 * styles 令牌同源的字面量色板（见 types.ts）。
 */
import { drawBarcodeToCanvas, encodeBarcode } from '@lh-ui/share/lib/core/barcode/logic'
import type { LhBarcodeEncodeResult, LhBarcodeType } from '@lh-ui/share/lib/core/barcode/types'
import type { LhBarcodeProps } from './types'
import { LH_BARCODE_CELL, LH_BARCODE_DEFAULTS, LH_BARCODE_FALLBACK_COLORS } from './types'

export type { LhBarcodeProps } from './types'

/** share 绘制函数的 ctx 形参形态（经 Parameters 提取，避免直接引用 DOM 类型） */
type DrawCtx = Parameters<typeof drawBarcodeToCanvas>[1]

/** 根视图状态（wxml 绑定；索引签名供 setData 直传） */
export interface LhBarcodeViewState {
  [key: string]: unknown
  /** 根类名（lh-barcode） */
  classes: string[]
  /** 画布 CSS 宽度 px（模块数 × cell；空 value 为 0） */
  canvasWidth: number
  /** 画布 CSS 高度 px（条高） */
  canvasHeight: number
  /** 可读文字（showText 时渲染；EAN13 为 13 位数字，CODE128 为原文） */
  barcodeText: string
  /** 无障碍标签（value 兜底） */
  ariaLabel: string
}

/** 编码 + 绘制参数（attached / observers / 绘制调度复用） */
export interface LhBarcodeDrawParams {
  /** 编码内容（空串 = 空态，清空画布不编码） */
  value: string
  /** 制式（CODE128 / EAN13） */
  type: LhBarcodeType
  /** 条高 px（canvas 高度） */
  height: number
  /** 左右静区模块数（已归一 ≥0） */
  margin: number
  /** 条色（未传走端内回退深色） */
  color: string
  /** 背景色（未传走端内回退浅色） */
  bgColor: string
  /** 画布 CSS 宽度 px（模块数 × cell） */
  canvasWidth: number
  /** 模块单元像素宽 */
  cell: number
  /** 底部是否渲染可读数字 */
  showText: boolean
}

/** 归一绘制 / 编码参数（attached / observers / 绘制调度复用） */
export function buildBarcodeDrawParams(props: LhBarcodeProps): LhBarcodeDrawParams {
  const pickNumber = (value: number | null | undefined, fallback: number) =>
    typeof value === 'number' && Number.isFinite(value) ? value : fallback
  return {
    value: props.value ?? LH_BARCODE_DEFAULTS.value,
    type: props.type ?? LH_BARCODE_DEFAULTS.type,
    height: pickNumber(props.height, LH_BARCODE_DEFAULTS.height),
    margin: Math.max(
      Number.isInteger(props.margin) ? (props.margin as number) : LH_BARCODE_DEFAULTS.margin,
      0,
    ),
    color: props.color || LH_BARCODE_FALLBACK_COLORS.color,
    bgColor: props.bgColor || LH_BARCODE_FALLBACK_COLORS.bgColor,
    canvasWidth: 0,
    cell: LH_BARCODE_CELL,
    showText: props.showText ?? LH_BARCODE_DEFAULTS.showText,
  }
}

/**
 * 构建根视图状态：类名 / 画布尺寸 / 可读文字 / 无障碍标签。
 *
 * 画布尺寸由编码结果换算（模块数 × cell），空 value 为空态（画布宽度 0
 * 不绘制）；aria 标签缺省时以 value 兜底。编码异常不在此抛错（绘制调度
 * 处 try/catch 守卫降级空态），视图状态按编码失败处理（宽度 0）。
 */
export function createLhBarcodeViewState(props: LhBarcodeProps): LhBarcodeViewState {
  const params = buildBarcodeDrawParams(props)
  let modules = 0
  let text = ''
  if (params.value) {
    try {
      const result = encodeBarcode(params.value, { type: params.type, margin: params.margin })
      modules = result.modules
      text = result.text
    } catch {
      // 编码异常（超 ASCII / EAN13 校验失败）：空态，绘制调度另行告警
      modules = 0
      text = ''
    }
  }
  return {
    classes: ['lh-barcode'],
    canvasWidth: modules * params.cell,
    canvasHeight: params.height,
    barcodeText: params.showText ? text : '',
    ariaLabel: params.value || 'lh-barcode',
  }
}

/**
 * canvas 2d 重绘：底色铺面 → share drawBarcodeToCanvas 逐条模块。
 *
 * 由组件 ready（canvas 节点就绪）与属性变化调度调用；ctx 为 dpr 缩放后的
 * 逻辑像素上下文，条模块按 cell 宽、height 高绘制，全部在 share core 内
 * 完成（本层不重算模块位）。
 */
export function drawBarcode(
  ctx: WxCanvasContext2D,
  result: LhBarcodeEncodeResult,
  params: LhBarcodeDrawParams,
): void {
  // 底色铺面（回退色板兜底，覆盖整张画布逻辑区域）
  ctx.fillStyle = params.bgColor
  ctx.fillRect(0, 0, params.canvasWidth, params.height)
  drawBarcodeToCanvas(
    result,
    ctx as unknown as DrawCtx,
    { cell: params.cell, height: params.height, color: params.color },
  )
}

/** 空态清空画布（空 value / 编码异常降级）：clearRect 整个画布逻辑区域 */
export function clearBarcode(ctx: WxCanvasContext2D, params: LhBarcodeDrawParams): void {
  ctx.clearRect(0, 0, params.canvasWidth, params.height)
}
