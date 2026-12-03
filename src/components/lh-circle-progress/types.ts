/**
 * lh-circle-progress 组件类型（消费 share core/circle-progress 的契约语义）
 *
 * 平台差异（登记）：本端为 **canvas 2d 形态**——小程序模板不支持 SVG
 * （share circle-progress styles 的 SVG 形态面向 web 端），轨道圆与进度弧
 * 由 share core 的 drawCircleTrack / drawCircleArc 直接在 canvas 2d 上下文
 * 绘制；wxml 无法调函数，文案 / 类名 / 无障碍属性由 logic 层
 * createLhCircleProgressViewState 预算后直传模板。
 *
 * format 为函数属性：小程序不支持函数属性，本端不实现（声明占位以对齐六端
 * 契约，文案格式化由使用方自行覆盖 text 视图字段或用 slot——本端无 slot）。
 */
import type { LhCircleProgressLinecap } from '@lh-ui/share/lib/core/circle-progress/types'

/** CircleProgress Props（与 plus / uniapp 同构；wxapp props 可选即未传） */
export interface LhCircleProgressProps {
  /** 进度百分比 0-100（受控，负数 / 超百由 share clampPercent 钳制） */
  modelValue?: number | null
  /** 环尺寸 px（直径，canvas 宽高） */
  size?: number | null
  /** 描边宽度 px */
  strokeWidth?: number | null
  /** 进度色：单色字符串或渐变色数组（数组首尾作渐变端点；'' 走端内回退主色） */
  color?: string | string[]
  /** 轨道色（未传走端内回退轨道色） */
  trackColor?: string
  /** 顺时针（默认 true；false 时 canvas arc 取 counterclockwise） */
  clockwise?: boolean | null
  /** 起始角度（度，0 = 12 点钟方向，顺时针为正） */
  startAngle?: number | null
  /** 展示默认百分比文案 */
  showText?: boolean | null
  /** 文案格式化器（小程序不支持函数属性，本端不实现，声明占位对齐契约） */
  format?: null
  /** 描边端点形状（butt / round / square，默认 round） */
  linecap?: LhCircleProgressLinecap
  /** 无障碍可达名称（未传取百分比文案兜底） */
  label?: string
}

/**
 * 默认值（properties 与单测的对齐基准，与 share
 * LH_CIRCLE_PROGRESS_DEFAULTS 同值——canvas 2d 形态不消费 SVG 专属项）。
 * 显式非空类型：properties 声明允许 null 透传，缺省归一在 logic 层消费。
 */
export const LH_CIRCLE_PROGRESS_DEFAULTS: {
  size: number
  strokeWidth: number
  clockwise: boolean
  startAngle: number
  showText: boolean
  linecap: LhCircleProgressLinecap
} = {
  size: 120,
  strokeWidth: 6,
  clockwise: true,
  startAngle: 0,
  showText: true,
  linecap: 'round',
}

/**
 * canvas 绘制回退色板（与 share styles/circle-progress/index.scss 的
 * $lh-circle-track-color / $lh-circle-arc-color 令牌字面量回退同源，
 * M-w13 登记；改令牌须双向同步）。canvas 不能消费 var(--lh-*) token
 * 字符串，color / track-color 未传时用同源字面量兜底。
 */
export const LH_CIRCLE_PROGRESS_FALLBACK_COLORS: { track: string; arc: string } = {
  track: '#EDE8E0',
  arc: '#2B4C7C',
}
