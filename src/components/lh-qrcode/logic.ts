/**
 * lh-qrcode 组件逻辑胶水（引 share core/qrcode 纯函数）
 *
 * 【契约】share `core/qrcode` 是跨端真源：编码器（encodeQrcode，
 * 自研纯 JS 实现完整 ISO/IEC 18004 链路：UTF-8 字节模式 → Reed-Solomon
 * 纠错 → 掩码择优 → 格式 / 版本信息，版本 1-40 全支持，零第三方依赖）、
 * canvas 2d 绘制（drawQrcodeToCanvas）、归一工具（normalize*）全部在
 * share logic。本层只做两件事：① 消费端 props → 视图状态（类名 / 画布
 * 尺寸 / 无障碍标签，wxml 无法调函数，由 setData 直传模板渲染）；
 * ② canvas 绘制调度——按画布尺寸换算单元像素（cell），把矩阵交给
 * share 绘制函数；空态（空 value）与编码异常（超容量）清空画布。
 *
 * 【端内降级】小程序模板不支持 SVG（share qrcode styles 的 SVG 形态
 * 面向 web 端），本端用 `<canvas type="2d">` + share 绘制函数；canvas
 * 不能消费 var(--lh-*) token 字符串，color / bg-color 未传时回退与
 * styles 令牌同源的字面量色板（见 types.ts）。
 */
import { drawQrcodeToCanvas, normalizeQrcodeVersion } from '@lh-ui/share/lib/core/qrcode/logic'
import type { LhQrcodeEccLevel, LhQrcodeMatrix } from '@lh-ui/share/lib/core/qrcode/types'
import type { LhQrcodeProps } from './types'
import { LH_QRCODE_DEFAULTS, LH_QRCODE_FALLBACK_COLORS } from './types'

export type { LhQrcodeProps } from './types'

/** share 绘制函数的 ctx 形参形态（经 Parameters 提取，避免直接引用 DOM 类型） */
type DrawCtx = Parameters<typeof drawQrcodeToCanvas>[1]

/** 根视图状态（wxml 绑定；索引签名供 setData 直传） */
export interface LhQrcodeViewState {
  [key: string]: unknown
  /** 根类名（lh-qrcode） */
  classes: string[]
  /** 画布 CSS 尺寸（px，canvas 节点宽高） */
  canvasSize: number
  /** 无障碍标签（label 优先，缺省取 value 兜底） */
  ariaLabel: string
}

/** 编码 + 绘制参数（attached / observers / 绘制调度复用） */
export interface LhQrcodeDrawParams {
  /** 编码文本（空串 = 空态，清空画布不编码） */
  value: string
  /** 纠错级别（已归一 L / M / Q / H） */
  level: LhQrcodeEccLevel
  /** 版本（已归一，0 = 自动） */
  version: number
  /** 静默区模块数（已归一 ≥0） */
  margin: number
  /** 模块色（未传走端内回退深色） */
  color: string
  /** 背景色（未传走端内回退浅色） */
  bgColor: string
  /** 画布 CSS 尺寸 px */
  size: number
}

/**
 * 归一绘制 / 编码参数（attached / observers / 绘制调度复用）
 *
 * level / version / margin 缺省取 LH_QRCODE_DEFAULTS 并经 share
 * normalize* 归一（非法字面量回退默认，防御透传到编码器抛错）；
 * size 非有限值回退默认（防御 NaN / undefined 透传到 canvas API）。
 */
/**
 * 静默区归一：非负整数保留，否则回退默认（share encodeQrcode 内部同样
 * 兜底，本层提前归一便于绘制参数稳定输出供单测断言）。
 */
function normalizeMargin(value: number | null | undefined): number {
  const raw = value ?? LH_QRCODE_DEFAULTS.margin
  return Number.isInteger(raw) && raw >= 0 ? raw : LH_QRCODE_DEFAULTS.margin
}

export function buildDrawParams(props: LhQrcodeProps): LhQrcodeDrawParams {
  const pickNumber = (value: number | null | undefined, fallback: number) =>
    typeof value === 'number' && Number.isFinite(value) ? value : fallback

  return {
    value: props.value ?? LH_QRCODE_DEFAULTS.value,
    level: props.level ?? LH_QRCODE_DEFAULTS.level,
    version: normalizeQrcodeVersion(pickNumber(props.version, LH_QRCODE_DEFAULTS.version)),
    margin: normalizeMargin(props.margin),
    color: props.color || LH_QRCODE_FALLBACK_COLORS.color,
    bgColor: props.bgColor || LH_QRCODE_FALLBACK_COLORS.bgColor,
    size: pickNumber(props.size, LH_QRCODE_DEFAULTS.size),
  }
}

/**
 * 构建根视图状态：类名 / 画布尺寸 / 无障碍标签。
 *
 * 画布尺寸与 aria 标签由 logic 层预算直传模板（wxml 无法调函数）；
 * level / version / margin / color 等不参与视图状态，仅在 canvas
 * 绘制时消费。aria-label 缺省时以 value 兜底（空 value 为空串）。
 */
export function createLhQrcodeViewState(props: LhQrcodeProps): LhQrcodeViewState {
  const { size, value } = buildDrawParams(props)
  const label = props.label ?? LH_QRCODE_DEFAULTS.label

  return {
    classes: ['lh-qrcode'],
    canvasSize: size,
    ariaLabel: label || value,
  }
}

/**
 * canvas 2d 重绘：底色铺面 → 逐深色模块 fillRect。
 *
 * 由组件 ready（canvas 节点就绪）与属性变化调度调用；ctx 为 dpr 缩放后的
 * 逻辑像素上下文，单元像素 cell = 画布尺寸 / (模块数 + 2 × 静默区)，
 * 绘制全部在 share core 内完成（本层不重算矩阵）。
 */
export function drawQrcode(
  ctx: WxCanvasContext2D,
  matrix: LhQrcodeMatrix,
  params: LhQrcodeDrawParams,
): void {
  const total = matrix.size + matrix.margin * 2
  const cell = params.size / total
  drawQrcodeToCanvas(
    matrix,
    ctx as unknown as DrawCtx,
    { color: params.color, bgColor: params.bgColor, cell },
  )
}

/** 空态清空画布（空 value / 编码异常降级）：clearRect 整个画布逻辑区域 */
export function clearQrcode(ctx: WxCanvasContext2D, size: number): void {
  ctx.clearRect(0, 0, size, size)
}
