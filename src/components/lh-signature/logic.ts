/**
 * lh-signature 组件逻辑胶水（引 share core/signature 纯函数）
 *
 * 【契约】share `core/signature` 是跨端真源：笔迹平滑（drawSmoothSegment，
 * 相邻三点二次贝塞尔插值）、整笔重绘（drawStroke）、点去抖（dedupePoints）、
 * 基准辅助线（drawSignatureGuideline）、空态判定（isCanvasBlank）、
 * 快照辅助（pushStroke / undoStroke / isSnapshotEmpty / redrawSnapshot）、
 * 触点归一（toSignaturePoint）全部在 share logic。本层只做两件事：
 * ① 消费端 props → 视图状态（类名 / 画布高度 / 空态占位 / 无障碍标签，
 * wxml 无法调函数，由 setData 直传模板渲染）；② canvas 绘制调度——
 * 把 share 绘制函数的 web CanvasRenderingContext2D 形参经类型桥接到
 * 小程序 canvas 2d 上下文，并按橡皮擦笔画切换合成模式回放。
 *
 * 【端内差异（登记）】① 触控事件映射：小程序只有 touch 事件（无 pointer），
 * touches[0].clientX/Y 为视口坐标，先减去画布布局偏移（SelectorQuery
 * fields rect）归一到画布坐标系；ctx 已按 dpr scale，绘制即逻辑像素，
 * 物理像素换算由 ctx.scale 承载（与 lh-chart / lh-qrcode 同口径）。
 * ② 橡皮擦：share redrawSnapshot 无擦除语义，本层在其上包一层
 * redrawSignature：普通笔画 source-over、橡皮擦笔画 destination-out
 * 回放（globalCompositeOperation）。
 */
import {
  drawSignatureGuideline,
  drawSmoothSegment,
  drawStroke,
  pushStroke,
  redrawSnapshot,
  toSignaturePoint,
  undoStroke,
} from '@lh-ui/share/lib/core/signature/logic'
import type {
  LhSignatureDrawOptions,
  LhSignaturePoint,
  LhSignatureSnapshot,
  LhSignatureStroke,
} from '@lh-ui/share/lib/core/signature/types'
import type {
  LhSignatureEntrySnapshot,
  LhSignatureProps,
  LhSignatureStrokeEntry,
} from './types'
import { LH_SIGNATURE_DEFAULTS, LH_SIGNATURE_FALLBACK_COLORS } from './types'

export type { LhSignatureProps, LhSignatureStrokeEntry, LhSignatureEntrySnapshot } from './types'

/** share 绘制函数的 ctx 形参形态（经 Parameters 提取，避免直接引用 DOM 类型） */
type DrawCtx = LhSignatureDrawOptions['ctx']

/** share redrawSnapshot 的 ctx 形参形态（结构同 DrawCtx） */
type RedrawCtx = Parameters<typeof redrawSnapshot>[0]
type GuidelineCtx = Parameters<typeof drawSignatureGuideline>[0]

/** 绘制调度参数（attached / observers / 绘制调度复用） */
export interface LhSignatureDrawParams {
  /** 线宽（默认 3，非法值回退 3） */
  lineWidth: number
  /** 笔色（未传走端内回退深色） */
  color: string
  /** 背景色（未传走端内回退浅色；空串 = 透明背景，不铺底色） */
  backgroundColor: string
  /** 辅助基准线 */
  guideline: boolean
  /** 禁用绘制 */
  disabled: boolean
  /** 橡皮擦模式 */
  eraser: boolean
  /** 画布高度 px */
  height: number
}

/** 归一绘制参数（非法值回退默认，防御 NaN / undefined 透传到 canvas API） */
export function buildDrawParams(props: LhSignatureProps): LhSignatureDrawParams {
  const pickNumber = (value: number | null | undefined, fallback: number) =>
    typeof value === 'number' && Number.isFinite(value) ? value : fallback

  return {
    lineWidth: pickNumber(props.lineWidth, LH_SIGNATURE_DEFAULTS.lineWidth),
    color: props.penColor || LH_SIGNATURE_FALLBACK_COLORS.pen,
    // 背景色未传时给回退浅色：橡皮擦合成与快照重绘需要可铺底色；
    // 视图模板不消费该值做透明区分（share styles 根容器自带令牌底色）
    backgroundColor: props.backgroundColor || LH_SIGNATURE_FALLBACK_COLORS.bg,
    guideline: props.guideline ?? LH_SIGNATURE_DEFAULTS.guideline,
    disabled: props.disabled ?? LH_SIGNATURE_DEFAULTS.disabled,
    eraser: props.eraser ?? LH_SIGNATURE_DEFAULTS.eraser,
    height: pickNumber(props.height, LH_SIGNATURE_DEFAULTS.height),
  }
}

/** 根视图状态（wxml 绑定；索引签名供 setData 直传） */
export interface LhSignatureViewState {
  [key: string]: unknown
  /** 根类名（lh-signature [--disabled] [--eraser]） */
  classes: string[]
  /** 画布高度 px（canvas 宽度 100% 由父容器决定） */
  canvasHeight: number
  /** 空态占位（无笔迹且未在绘制时展示） */
  empty: boolean
  /** 无障碍标签（固定「签名」） */
  ariaLabel: string
}

/**
 * 构建根视图状态：类名 / 画布高度 / 空态占位 / 无障碍标签。
 *
 * 类名由端侧按 disabled / eraser 修饰产出（lh-signature / --disabled /
 * --eraser，share styles 的 BEM 命名）；空态占位在快照为空且未在绘制时
 * 展示（请签名 提示）；aria 标签固定「签名」，供读屏识别画布区域。
 */
export function createLhSignatureViewState(
  props: LhSignatureProps,
  snapshot: LhSignatureEntrySnapshot,
  drawing = false,
): LhSignatureViewState {
  const params = buildDrawParams(props)
  const classes = ['lh-signature']
  if (params.disabled) classes.push('lh-signature--disabled')
  if (params.eraser) classes.push('lh-signature--eraser')

  return {
    classes,
    canvasHeight: params.height,
    empty: !drawing && snapshot.strokes.length === 0,
    ariaLabel: '签名',
  }
}

/**
 * 单笔提交（share pushStroke 的端侧条目包装：追加 eraser 标记）。
 *
 * 不可变约定：返回新快照，旧快照保留给 undo 栈外逻辑。
 */
export function pushEntryStroke(
  snapshot: LhSignatureEntrySnapshot,
  stroke: LhSignatureStrokeEntry,
): LhSignatureEntrySnapshot {
  const pushed = pushStroke(
    snapshot as unknown as LhSignatureSnapshot,
    stroke as unknown as LhSignatureStroke,
  )
  return { strokes: pushed.strokes as unknown as LhSignatureStrokeEntry[] }
}

/** 撤销最后一笔（share undoStroke 不可变出栈，保留条目的 eraser 标记） */
export function undoEntryStroke(snapshot: LhSignatureEntrySnapshot): LhSignatureEntrySnapshot {
  const undone = undoStroke(snapshot as unknown as LhSignatureSnapshot)
  return { strokes: undone.strokes as unknown as LhSignatureStrokeEntry[] }
}

/** 触点归一：视口坐标 → 画布坐标（share toSignaturePoint，scale=1 逻辑像素） */
export function toSignatureCanvasPoint(
  clientX: number,
  clientY: number,
  layoutX: number,
  layoutY: number,
): LhSignaturePoint {
  return toSignaturePoint(clientX, clientY, layoutX, layoutY, 1)
}

/**
 * canvas 2d 快照重绘（share redrawSnapshot 的端侧增强版）。
 *
 * 清空画布 → 背景铺面 → 基准辅助线（guideline 时，share
 * drawSignatureGuideline）→ 回放全部笔画：普通笔画 source-over，
 * 橡皮擦笔画 destination-out（擦除合成）。ctx 为 dpr 缩放后的逻辑像素
 * 上下文，宽高传画布 CSS 尺寸。
 */
export function redrawSignature(
  ctx: WxCanvasContext2D,
  width: number,
  height: number,
  snapshot: LhSignatureEntrySnapshot,
  params: LhSignatureDrawParams,
): void {
  // 背景 / 辅助线用普通合成铺面（空快照走 share redrawSnapshot 仅清空 + 铺底）
  redrawSnapshot(
    ctx as unknown as RedrawCtx,
    width,
    height,
    { strokes: [] } as unknown as LhSignatureSnapshot,
    {
      lineWidth: params.lineWidth,
      backgroundColor: params.backgroundColor || undefined,
    },
  )
  if (params.guideline) {
    drawSignatureGuideline(
      ctx as unknown as GuidelineCtx,
      width,
      height,
      LH_SIGNATURE_FALLBACK_COLORS.guideline,
    )
  }
  // 逐笔回放：橡皮擦笔画切 destination-out 合成
  for (const stroke of snapshot.strokes) {
    const drawOptions: LhSignatureDrawOptions = {
      ctx: ctx as unknown as DrawCtx,
      lineWidth: params.lineWidth,
      color: stroke.eraser ? bgColor(params) : params.color,
    }
    if (stroke.eraser) {
      ctx.save()
      ctx.globalCompositeOperation = 'destination-out'
      drawStroke(drawOptions, stroke)
      ctx.restore()
    } else {
      drawStroke(drawOptions, stroke)
    }
  }
}

/** 橡皮擦描边色：destination-out 合成只看 alpha，取底色即可 */
function bgColor(params: LhSignatureDrawParams): string {
  return params.backgroundColor || LH_SIGNATURE_FALLBACK_COLORS.bg
}

/**
 * 增量绘制一段笔迹（touchmove 高频调用）：share drawSmoothSegment，
 * eraser 时切 destination-out 合成擦除路径下的既有笔迹。
 */
export function drawSignatureSegment(
  ctx: WxCanvasContext2D,
  params: LhSignatureDrawParams,
  prev: LhSignaturePoint,
  curr: LhSignaturePoint,
): void {
  const drawOptions: LhSignatureDrawOptions = {
    ctx: ctx as unknown as DrawCtx,
    lineWidth: params.lineWidth,
    color: params.eraser ? bgColor(params) : params.color,
  }
  if (params.eraser) {
    ctx.save()
    ctx.globalCompositeOperation = 'destination-out'
    drawSmoothSegment(drawOptions, prev, curr)
    ctx.restore()
  } else {
    drawSmoothSegment(drawOptions, prev, curr)
  }
}
