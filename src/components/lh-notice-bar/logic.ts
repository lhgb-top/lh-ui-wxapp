/**
 * lh-notice-bar 组件逻辑胶水（引 share core/notice-bar 纯函数）
 *
 * 【契约】share `core/notice-bar` 是跨端真源：props 归一（resolveNoticeBarProps）、
 * 多行拆分（splitNoticeLines：`\n` 分隔去空行保序）、滚动判定（shouldRollNotice：
 * mode=none 或内容未溢出不滚）、滚动时长（noticeRollDurationMs：距离 / 速率）、
 * 无缝循环文本（noticeLoopText：至少两份副本）、类名（getNoticeBarClassNames：
 * lh-notice-bar [--rollable] [--closeable]）、无障碍标签（getNoticeBarAria）
 * 全在 share logic。本层只做两件事：① 端侧 props → 视图状态（类名 / 行序列 /
 * 无障碍标签）；② 滚动几何换算——度量出的容器 / 内容宽度 + 循环副本总宽 →
 * 起止偏移与单轮时长，组件层据此 setData 驱动跑马灯。
 *
 * 【端内差异（登记）】web 端走 CSS animation / rAF，**MP 端滚动用 setData
 * 驱动**：每 TICK_MS 推进 speed × TICK / 1000 px，偏移量经本层几何函数
 * 换算（起 = 容器宽右沿进场，止 = -循环总宽左沿出场，到点回到起点循环）；
 * 单轮时长 = share noticeRollDurationMs(循环总宽, 容器宽, speed) 与 share
 * 语义一致（「从右沿进、左沿出」）。**多行文案为静态堆叠**（splitNoticeLines
 * 拆行逐行渲染，滚动仅单行场景驱动——多行滚动在窄屏端无读屏意义，登记为
 * 端内口径）。close / replay 事件由组件层 triggerEvent 承载（share 不含事件）。
 */
import {
  getNoticeBarAria,
  getNoticeBarClassNames,
  noticeLoopText,
  noticeRollDurationMs,
  resolveNoticeBarProps,
  shouldRollNotice,
  splitNoticeLines,
} from '@lh-ui/share/lib/core/notice-bar/logic'
import type { LhNoticeBarMode } from './types'
import type { LhNoticeBarProps } from './types'
import { LH_NOTICE_BAR_DEFAULTS } from './types'

export type { LhNoticeBarProps, LhNoticeBarMode } from './types'

/** 根视图状态（wxml 绑定；索引签名供 setData 直传） */
export interface LhNoticeBarViewState {
  [key: string]: unknown
  /** 根类名（lh-notice-bar [--rollable] [--closeable]） */
  classes: string[]
  /** 播报行序列（`\n` 拆分去空行保序；空文案 → []） */
  lines: string[]
  /** 是否单行（滚动驱动的判定输入：多行静态堆叠） */
  single: boolean
  /** 无障碍标签（文案本身即读屏内容） */
  ariaLabel: string
}

/** 滚动几何（组件层 setData 驱动的输入） */
export interface LhNoticeBarScrollGeometry {
  /** 是否滚动（mode=roll 且内容溢出容器） */
  rolling: boolean
  /** 起始偏移 px（容器宽：内容右沿进场） */
  startOffset: number
  /** 结束偏移 px（-循环总宽：内容左沿出场） */
  endOffset: number
  /** 单轮时长 ms（share noticeRollDurationMs：距离 / 速率） */
  durationMs: number
}

/** 构建根视图状态：类名 / 行序列 / 单行判定 / 无障碍标签 */
export function createLhNoticeBarViewState(props: LhNoticeBarProps): LhNoticeBarViewState {
  const resolved = resolveNoticeBarProps({
    ...props,
    speed: props.speed ?? undefined,
    delay: props.delay ?? undefined,
  })
  const lines = splitNoticeLines(props.text)
  return {
    classes: getNoticeBarClassNames({ mode: resolved.mode, closeable: resolved.closeable }),
    lines,
    single: lines.length === 1,
    ariaLabel: getNoticeBarAria(resolved.text || undefined),
  }
}

/**
 * 构建滚动几何：容器宽 / 单副本内容宽 / 循环副本总宽 → 起止偏移与时长。
 *
 * rolling 判定走 share shouldRollNotice（容器宽未知按溢出处理，端内度量
 * 前安全降级）；循环总宽未知（loopWidth=0）时按 2 × 单副本回退，保证
 * 时长换算始终有值。起止语义对齐 share「从右沿进、左沿出」：一起一伏
 * 的位移距离 = 循环总宽 + 容器宽，与 noticeRollDurationMs 的距离公式
 * 严格同源。
 */
export function buildNoticeBarScrollGeometry(opts: {
  mode: LhNoticeBarMode
  contentWidth: number
  containerWidth: number
  loopWidth?: number
  speed?: number | null
}): LhNoticeBarScrollGeometry {
  const rolling = shouldRollNotice(opts.mode, opts.contentWidth, opts.containerWidth)
  if (!rolling) {
    return { rolling: false, startOffset: 0, endOffset: 0, durationMs: 0 }
  }
  const container = Math.max(opts.containerWidth, 0)
  const loop = opts.loopWidth && opts.loopWidth > 0 ? opts.loopWidth : opts.contentWidth * 2
  return {
    rolling: true,
    startOffset: container,
    endOffset: -loop,
    durationMs: noticeRollDurationMs(loop, container, opts.speed ?? undefined),
  }
}

/** 循环文本（share noticeLoopText 真源：至少两份副本保证视口内有内容） */
export function buildNoticeBarLoopText(
  line: string,
  contentWidth: number,
  containerWidth: number,
): string {
  return noticeLoopText(line, contentWidth, containerWidth)
}

/** 单轮时长换算（share noticeRollDurationMs 真源，单测可直测） */
export function buildNoticeBarDurationMs(
  loopWidth: number,
  containerWidth: number,
  speed?: number | null,
): number {
  return noticeRollDurationMs(loopWidth, containerWidth, speed ?? LH_NOTICE_BAR_DEFAULTS.speed)
}
