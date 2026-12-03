/**
 * lh-circle-progress 组件逻辑胶水（引 share core/circle-progress 纯函数）
 *
 * 【契约】share `core/circle-progress` 是跨端真源：几何换算 / 角度换算 /
 * 颜色归一 / canvas 2d 绘制 / 无障碍属性全在其 logic。本层只做两件事：
 * ① 消费端 props → 视图状态（类名 / 文案 / 无碍属性 / 画布尺寸，wxml 无法
 * 调函数，由 setData 直传模板渲染）；② canvas 绘制调度——把 share 的
 * drawCircleTrack + drawCircleArc 组合成一次重绘（props 变化时先清屏再
 * 轨道后弧，保证重绘不叠影）。
 *
 * 【端内降级】小程序模板不支持 SVG（share circle-progress styles 的 SVG
 * 形态面向 web 端），本端用 `<canvas type="2d">` + share 绘制函数消费同源
 * 几何口径；canvas 不能消费 var(--lh-*) token 字符串，color / track-color
 * 未传时回退与 styles 令牌同源的字面量色板（见 types.ts）。
 *
 * 【format】小程序不支持函数属性，本端不实现 format——文案格式化由使用方
 * 自行覆盖 text 视图字段；默认文案 = 取整百分号（share formatPercentText）。
 */
import {
  clampPercent,
  drawCircleArc,
  drawCircleTrack,
  formatCircleText,
  getCircleProgressAria,
  getCircleProgressClassNames,
  resolveCircleColors,
} from '@lh-ui/share/lib/core/circle-progress/logic'
import type { LhCircleProgressLinecap } from '@lh-ui/share/lib/core/circle-progress/types'
import type { LhCircleProgressProps } from './types'
import {
  LH_CIRCLE_PROGRESS_DEFAULTS,
  LH_CIRCLE_PROGRESS_FALLBACK_COLORS,
} from './types'

export type { LhCircleProgressProps } from './types'

/** share 绘制函数的参数形态（经 Parameters 提取，避免直接引用 DOM 类型） */
type DrawTrackOptions = Parameters<typeof drawCircleTrack>[0]
type DrawArcOptions = Parameters<typeof drawCircleArc>[0]

/** 根视图状态（wxml 绑定；索引签名供 setData 直传） */
export interface LhCircleProgressViewState {
  [key: string]: unknown
  /** 根类名（lh-circle-progress [--no-text]） */
  classes: string[]
  /** 环内文案（showText=false 时为空串；默认取整百分号） */
  text: string
  /** 无障碍标签（label 优先，默认取百分比文案兜底） */
  ariaLabel: string
  /** 无障碍当前值（已钳制 0-100） */
  ariaValueNow: number
  /** 画布 CSS 尺寸（px，canvas 节点宽高） */
  canvasSize: number
}

/**
 * 归一绘制参数（attached / observers / 绘制调度复用）
 *
 * size / strokeWidth / startAngle / clockwise / showText 缺省取
 * LH_CIRCLE_PROGRESS_DEFAULTS；非有限值回退默认（防御 NaN / undefined
 * 透传到 canvas API 导致整环不渲染）。
 */
export function resolveCircleDrawParams(props: LhCircleProgressProps): {
  percent: number
  size: number
  strokeWidth: number
  clockwise: boolean
  startAngle: number
  showText: boolean
  linecap: LhCircleProgressLinecap
  trackColor: string
  arcColors: string[]
} {
  const pickNumber = (value: number | null | undefined, fallback: number) =>
    typeof value === 'number' && Number.isFinite(value) ? value : fallback

  const size = pickNumber(props.size, LH_CIRCLE_PROGRESS_DEFAULTS.size)
  const strokeWidth = pickNumber(props.strokeWidth, LH_CIRCLE_PROGRESS_DEFAULTS.strokeWidth)
  const startAngle = pickNumber(props.startAngle, LH_CIRCLE_PROGRESS_DEFAULTS.startAngle)
  const clockwise = props.clockwise ?? LH_CIRCLE_PROGRESS_DEFAULTS.clockwise
  const showText = props.showText ?? LH_CIRCLE_PROGRESS_DEFAULTS.showText
  const linecap = props.linecap ?? LH_CIRCLE_PROGRESS_DEFAULTS.linecap
  const percent = clampPercent(props.modelValue ?? 0)
  const trackColor = props.trackColor || LH_CIRCLE_PROGRESS_FALLBACK_COLORS.track
  const arcColors = resolveArcColors(props.color)

  return { percent, size, strokeWidth, clockwise, startAngle, showText, linecap, trackColor, arcColors }
}

/**
 * 进度弧色组归一：color 单色 → [c]；数组去空（≥2 色为渐变端点）；
 * 未传 / 空串 → 端内回退主色（与 styles 令牌字面量同源）。
 */
export function resolveArcColors(color: string | string[] | undefined): string[] {
  const resolved = resolveCircleColors(color)
  return resolved.colors.length > 0 ? resolved.colors : [LH_CIRCLE_PROGRESS_FALLBACK_COLORS.arc]
}

/**
 * 构建根视图状态：类名 / 文案 / 无障碍属性 / 画布尺寸。
 *
 * classes 由 share getCircleProgressClassNames 真源产出（showText=false
 * 追加 --no-text 修饰，WXSS 侧隐藏 __text 覆盖层）；文案默认取整百分号
 * （format 未传——小程序不支持函数属性）；aria 属性包由 share
 * getCircleProgressAria 产出，aria-label 缺省时以百分比文案兜底。
 */
export function createLhCircleProgressViewState(props: LhCircleProgressProps): LhCircleProgressViewState {
  const { percent, size, showText } = resolveCircleDrawParams(props)

  const text = formatCircleText(percent)
  const aria = getCircleProgressAria({ percentage: percent, label: props.label })
  const ariaLabel = (aria['aria-label'] as string | undefined) || text

  return {
    classes: getCircleProgressClassNames({ showText }),
    text: showText ? text : '',
    ariaLabel,
    ariaValueNow: percent,
    canvasSize: size,
  }
}

/**
 * canvas 2d 重绘：清屏 → 轨道圆（底层灰圈）→ 进度弧（上层彩圈）。
 *
 * 由组件 ready（canvas 节点就绪）与属性变化调度调用；ctx 为 dpr 缩放后的
 * 逻辑像素上下文，几何换算全部在 share core 内完成（本层不重算几何）。
 * colors 为空时 share drawCircleArc 直接跳过（本端已兜底回退色）。
 */
export function drawCircleProgress(
  ctx: WxCanvasContext2D,
  props: LhCircleProgressProps,
): void {
  const { size, strokeWidth, clockwise, startAngle, linecap, trackColor, arcColors, percent } =
    resolveCircleDrawParams(props)

  ctx.clearRect(0, 0, size, size)

  drawCircleTrack({
    ctx: ctx as unknown as DrawTrackOptions['ctx'],
    size,
    strokeWidth,
    color: trackColor,
    linecap,
  })

  drawCircleArc({
    ctx: ctx as unknown as DrawArcOptions['ctx'],
    size,
    strokeWidth,
    percent,
    colors: arcColors,
    startAngle,
    clockwise,
    linecap,
  })
}
