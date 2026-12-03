/**
 * lh-signature 组件类型（消费 share core/signature 的契约语义）
 *
 * 平台差异（登记）：本端为 **canvas 2d 形态**——share signature 的 web 形态
 * 面向 pointer 事件，小程序模板只支持 touch 事件，触控点由组件层归一为
 * LhSignaturePoint 后喂入 share 纯函数（drawSmoothSegment 增量绘制 /
 * drawStroke 快照重绘 / pushStroke / undoStroke / isSnapshotEmpty /
 * redrawSnapshot / isCanvasBlank）。wxml 无法调函数，画布高度 / 空态 /
 * 无障碍标签由 logic 层 createLhSignatureViewState 预算后直传模板。
 */
import type { LhSignaturePoint } from '@lh-ui/share/lib/core/signature/types'

/** Signature Props（与 plus / uniapp 同构；wxapp props 可选即未传） */
export interface LhSignatureProps {
  /** 笔色（未传走端内回退深色） */
  penColor?: string
  /** 线宽（默认 3） */
  lineWidth?: number | null
  /** 背景色（未传走端内回退浅色；同时决定 isCanvasBlank 的底色判定） */
  backgroundColor?: string
  /** 禁用绘制（默认 false） */
  disabled?: boolean
  /** 辅助基准线（默认 false） */
  guideline?: boolean
  /** 画布高度 px（默认 200，宽度 100% 由父容器决定） */
  height?: number | null
  /** 橡皮擦模式（默认 false；笔画以 destination-out 合成擦除） */
  eraser?: boolean
}

/**
 * 默认值（properties 与单测的对齐基准，与 share LH_SIGNATURE_DEFAULTS
 * 同值——penColor / backgroundColor 为端内回退色板，canvas 不能消费
 * var(--lh-*) token 字符串）。显式非空类型：properties 声明允许 null
 * 透传（line-width / height type: null），缺省归一在 logic 层消费。
 */
export const LH_SIGNATURE_DEFAULTS: {
  penColor: string
  lineWidth: number
  backgroundColor: string
  disabled: boolean
  guideline: boolean
  height: number
  eraser: boolean
} = {
  penColor: '',
  lineWidth: 3,
  backgroundColor: '',
  disabled: false,
  guideline: false,
  height: 200,
  eraser: false,
}

/**
 * canvas 绘制回退色板（与 share styles/signature/index.scss 的
 * $lh-signature-bg / 笔色令牌字面量回退同源；canvas 不能消费
 * var(--lh-*) token 字符串，pen-color / background-color 未传时用
 * 同源字面量兜底）。
 */
export const LH_SIGNATURE_FALLBACK_COLORS: { pen: string; bg: string; guideline: string } = {
  pen: '#1D2129',
  bg: '#FFFFFF',
  guideline: '#E5E6EB',
}

/**
 * 端侧笔画条目（share LhSignatureStroke 的超集：追加 eraser 标记，
 * 橡皮擦笔画在快照重绘时以 destination-out 合成回放）。
 */
export interface LhSignatureStrokeEntry {
  /** 一笔的连续点序列（touch 事件归一后的画布坐标） */
  points: LhSignaturePoint[]
  /** 是否为橡皮擦笔画（true 以擦除合成回放） */
  eraser?: boolean
}

/**
 * 画布快照（端侧条目形态；与 share pushStroke / undoStroke /
 * isSnapshotEmpty 纯函数结构兼容，strokes 元素为 share 笔画的超集）。
 */
export interface LhSignatureEntrySnapshot {
  strokes: LhSignatureStrokeEntry[]
}
