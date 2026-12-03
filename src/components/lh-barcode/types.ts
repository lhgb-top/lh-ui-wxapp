/**
 * lh-barcode 组件类型（消费 share core/barcode 的契约语义）
 *
 * 平台差异（登记）：本端为 **canvas 2d 形态**——share barcode styles 的
 * SVG 形态面向 web 端，小程序模板不支持 SVG，模块位数组（1=条 / 0=空）
 * 由 share core 的 encodeBarcode（CODE128 A/B/C 子集自动择优 + mod 103
 * 校验位 / EAN-13 三套编码 + 校验位补全，标准数据自研实现，零第三方
 * 依赖）产出后，经 drawBarcodeToCanvas 直接绘制在 `<canvas type="2d">` 上。
 */
import type { LhBarcodeType } from '@lh-ui/share/lib/core/barcode/types'

/** Barcode Props（与 plus / uniapp 同构；wxapp props 可选即未传） */
export interface LhBarcodeProps {
  /** 编码内容（EAN13 为 12 或 13 位数字，12 位自动补校验位、13 位校验不通过抛错） */
  value?: string
  /** 编码制式（默认 CODE128） */
  type?: LhBarcodeType
  /** 条高 px（canvas 高度，默认 64） */
  height?: number | null
  /** 左右静区（模块数，默认 10） */
  margin?: number | null
  /** 前景色（条色，未传走端内回退深色） */
  color?: string
  /** 背景色（未传走端内回退浅色） */
  bgColor?: string
  /** 底部可读数字（EAN13 为 13 位数字；CODE128 为原文） */
  showText?: boolean
}

/**
 * 默认值（properties 与单测的对齐基准，与 share LH_BARCODE_DEFAULTS
 * 同值）。显式非空类型：properties 声明允许 null 透传，缺省归一在
 * logic 层消费。
 */
export const LH_BARCODE_DEFAULTS: {
  value: string
  type: LhBarcodeType
  height: number
  margin: number
  color: string
  bgColor: string
  showText: boolean
} = {
  value: '',
  type: 'CODE128',
  height: 64,
  margin: 10,
  color: '',
  bgColor: '',
  showText: false,
}

/** 模块单元像素宽（整数 px 保证条纹边缘清晰，可扫描） */
export const LH_BARCODE_CELL = 2

/**
 * canvas 绘制回退色板（与 share styles/barcode/index.scss 的
 * $lh-barcode-color / $lh-barcode-bg 令牌字面量回退同源；canvas 不能
 * 消费 var(--lh-*) token 字符串，color / bg-color 未传时用同源字面量兜底）。
 */
export const LH_BARCODE_FALLBACK_COLORS: { color: string; bgColor: string } = {
  color: '#1D2129',
  bgColor: '#FFFFFF',
}
