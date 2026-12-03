/**
 * lh-watermark 组件类型（消费 share core/watermark 的换算语义）
 *
 * 平台差异（登记）：本端统一 CSS 网格平铺形态（无 canvas tile，
 * 同 uniapp 口径）——view 网格单元 + transform rotate 平铺，
 * 平铺位置换算走 share core 的 layoutWatermarkCells 纯函数。
 */

/** Watermark Props（与 plus / uniapp 同构；wxapp props 可选即未传） */
export interface LhWatermarkProps {
  /** 水印文字（多行以 \n 分隔）；image 未传时生效 */
  content?: string
  /** 水印图片地址；传入时优先于 content */
  image?: string
  /** 整体不透明度（0-1） */
  opacity?: number
  /** 单元 tile 旋转角度（度） */
  rotate?: number
  /** 水平间距 px */
  gapX?: number
  /** 垂直间距 px（未传取 gapX） */
  gapY?: number
  /** 文字字号 px（未传取 watermark.fontSize 令牌） */
  fontSize?: number
  /** 文字颜色（未传取 color.text.primary 令牌） */
  fontColor?: string
  /** 水印层层级（未传取 zIndex.normal） */
  zIndex?: number
  /** true 全屏覆盖；false 绝对定位于最近定位父级 */
  fullscreen?: boolean
  /** 关闭水印（不渲染水印层） */
  disabled?: boolean
}

export const LH_WATERMARK_DEFAULTS: Required<
  Pick<LhWatermarkProps, 'opacity' | 'rotate' | 'gapX' | 'fullscreen' | 'disabled'>
> = {
  opacity: 0.15,
  rotate: -22,
  gapX: 100,
  fullscreen: false,
  disabled: false,
}

/** 网格平铺单元（wxml 列表绑定） */
export interface LhWatermarkCell {
  /** 唯一键 */
  key: string
  /** 内联定位样式（left/top + 尺寸） */
  cellStyle: string
}
