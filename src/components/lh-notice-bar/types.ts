/**
 * lh-notice-bar 组件类型（消费 share core/notice-bar 的契约语义）
 *
 * 跑马灯播报：滚动几何全部为 share 纯函数（shouldRollNotice /
 * noticeRollDurationMs / noticeLoopText），MP 端滚动由 setData 驱动
 * （几何用 core 纯函数），非 web 端的 CSS animation 形态。
 */

/** 播报模式：roll 跑马灯；none 静止 */
export type LhNoticeBarMode = 'roll' | 'none'

/** Notice Bar Props（与 plus / uniapp 同构；wxapp props 可选即未传） */
export interface LhNoticeBarProps {
  /** 播报文案（`\n` 分隔多行时逐行渲染；滚动仅单行场景驱动） */
  text?: string
  /** 播报模式（默认 roll） */
  mode?: LhNoticeBarMode
  /** 滚动速率（px/s；默认 60） */
  speed?: number | null
  /** 首次播放延迟（ms；默认 1000） */
  delay?: number | null
  /** 右侧关闭按钮 */
  closeable?: boolean
  /** 左侧通告图标名（iconfont 字形名） */
  leftIcon?: string
}

/**
 * 默认值（properties 与单测的对齐基准，与 share LH_NOTICE_BAR_DEFAULTS
 * 同值）。显式非空类型：speed / delay 声明允许 null 透传（properties
 * type: null），缺省归一在 logic / 组件层消费。
 */
export const LH_NOTICE_BAR_DEFAULTS: {
  text: string
  mode: LhNoticeBarMode
  speed: number
  delay: number
  closeable: boolean
  leftIcon: string
} = {
  text: '',
  mode: 'roll',
  speed: 60,
  delay: 1000,
  closeable: false,
  leftIcon: '',
}

/** 滚动驱动时钟周期（ms；setData 每 tick 推进 speed × TICK / 1000 px） */
export const LH_NOTICE_BAR_TICK_MS = 30
