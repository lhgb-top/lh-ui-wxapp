/**
 * lh-qrcode 组件类型（消费 share core/qrcode 的契约语义）
 *
 * 平台差异（登记）：本端为 **canvas 2d 形态**——share qrcode styles 的
 * SVG / img 形态面向 web 端，小程序模板不支持 SVG，二维码模块矩阵由
 * share core 的 encodeQrcode（自研纯 JS 编码器，零第三方依赖）产出后，
 * 经 drawQrcodeToCanvas 直接绘制在 `<canvas type="2d">` 上；wxml 无法
 * 调函数，画布尺寸 / 无障碍标签由 logic 层 createLhQrcodeViewState
 * 预算后直传模板。
 */
import type { LhQrcodeEccLevel } from '@lh-ui/share/lib/core/qrcode/types'

/** Qrcode Props（与 plus / uniapp 同构；wxapp props 可选即未传） */
export interface LhQrcodeProps {
  /** 编码文本（UTF-8，支持中文；空串 = 空态清空画布） */
  value?: string
  /** 纠错级别（L / M / Q / H，默认 M） */
  level?: LhQrcodeEccLevel
  /** 版本 1-40（0 = 自动选最小可容纳版本；非有限值回退 0） */
  version?: number | null
  /** 静默区模块数（默认 4，spec 最小值；非有限值回退 4） */
  margin?: number | null
  /** 前景色（模块色，未传走端内回退深色） */
  color?: string
  /** 背景色（未传走端内回退浅色） */
  bgColor?: string
  /** 画布尺寸 px（canvas 宽高，默认 120） */
  size?: number | null
  /** 无障碍可达名称（未传取 value 兜底） */
  label?: string
}

/**
 * 默认值（properties 与单测的对齐基准，与 share LH_QRCODE_DEFAULTS
 * 同值——canvas 2d 形态不消费 SVG 专属项）。显式非空类型：properties
 * 声明允许 null 透传，缺省归一在 logic 层消费。
 */
export const LH_QRCODE_DEFAULTS: {
  value: string
  level: LhQrcodeEccLevel
  version: number
  margin: number
  color: string
  bgColor: string
  size: number
  label: string
} = {
  value: '',
  level: 'M',
  version: 0,
  margin: 4,
  color: '',
  bgColor: '',
  size: 120,
  label: '',
}

/**
 * canvas 绘制回退色板（与 share styles/qrcode/index.scss 的
 * $lh-qrcode-color / $lh-qrcode-bg 令牌字面量回退同源；canvas 不能
 * 消费 var(--lh-*) token 字符串，color / bg-color 未传时用同源字面量兜底）。
 */
export const LH_QRCODE_FALLBACK_COLORS: { color: string; bgColor: string } = {
  color: '#1D2129',
  bgColor: '#FFFFFF',
}
