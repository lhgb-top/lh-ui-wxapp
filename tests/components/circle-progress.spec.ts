/**
 * lh-circle-progress 单测：端侧 logic 胶水 + Component 调度模拟（canvas mock）
 *
 * - logic 层：视图状态映射（类名 / 文案 / aria / 画布尺寸）、钳制、渐变色组
 *   归一、drawCircleProgress 的 canvas 绘制调度（清屏 → 轨道 → 弧）
 * - Component 层：properties 默认值、attached 首屏视图数据、ready 经
 *   SelectorQuery `.node()` 取 canvas 上下文（对齐 lh-chart 测试口径 mock）
 *   后首绘、observers 联动重绘 / size 变化重建后备存储
 *
 * share core 的几何换算 / 绘制纯函数底座由 share 仓单测覆盖，此处只测
 * 端侧包装与调度消费。无事件、无内部态（canvas 句柄为非响应式字段）。
 */
import { beforeEach, describe, expect, it, vi } from 'vitest'
import {
  createLhCircleProgressViewState,
  drawCircleProgress,
  resolveArcColors,
  resolveCircleDrawParams,
} from '../../src/components/lh-circle-progress/logic'
import { createLhCircleProgressOptions } from '../../src/components/lh-circle-progress/lh-circle-progress'
import {
  LH_CIRCLE_PROGRESS_DEFAULTS,
  LH_CIRCLE_PROGRESS_FALLBACK_COLORS,
} from '../../src/components/lh-circle-progress/types'
import type { WxComponentOptions, WxComponentInstance } from '../../src/types/wx'
import type { LhCircleProgressProps } from '../../src/components/lh-circle-progress/types'

const base: LhCircleProgressProps = { ...LH_CIRCLE_PROGRESS_DEFAULTS }

/** 模拟组件实例（行为对齐 runtime-smoke 的 FakeInstance + canvas 查询） */
interface FakeInstance extends WxComponentInstance {
  events: Array<{ name: string; detail?: Record<string, unknown> }>
  query: WxSelectorQuery | null
}

/**
 * 挂载组件：properties 默认值注入 → 方法绑定 → attached（→ ready 可选）。
 * query 为 createSelectorQuery 的返回（canvas 节点 mock），未传时返回 null
 * （对齐 runtime-smoke 的降级口径）。
 */
function mount(
  options: WxComponentOptions,
  initialProps?: Record<string, unknown>,
  query: WxSelectorQuery | null = null,
  withReady = false,
): FakeInstance {
  const inst: FakeInstance = {
    data: { ...(options.data ?? {}) },
    properties: {},
    events: [],
    query,
    setData(d: Record<string, unknown>) {
      Object.assign(inst.data, d)
    },
    triggerEvent(name: string, detail?: Record<string, unknown>) {
      inst.events.push({ name, detail })
    },
    getRelationNodes() {
      return []
    },
    createSelectorQuery() {
      return inst.query
    },
  }
  for (const [key, decl] of Object.entries(options.properties ?? {})) {
    inst.properties[key] = initialProps?.[key] ?? decl.value
  }
  for (const [name, method] of Object.entries(options.methods ?? {})) {
    Object.assign(inst, { [name]: (method as (...a: unknown[]) => unknown).bind(inst) })
  }
  options.lifetimes?.attached?.call(inst)
  if (withReady) options.lifetimes?.ready?.call(inst)
  return inst
}

/** properties 变化 → 触发 observers */
function patchProps(
  inst: FakeInstance,
  options: WxComponentOptions,
  patch: Record<string, unknown>,
) {
  Object.assign(inst.properties, patch)
  for (const [keyStr, handler] of Object.entries(options.observers ?? {})) {
    const keys = keyStr.split(',').map((k) => k.trim())
    if (Object.keys(patch).some((k) => keys.includes(k))) {
      ;(handler as (...a: unknown[]) => unknown).apply(inst, [])
    }
  }
}

/** mock canvas 2d 上下文：记录调用与属性赋值 */
function makeMockCtx() {
  const gradient = { addColorStop: vi.fn() }
  const ctx: Record<string, unknown> = {
    createLinearGradient: vi.fn(() => gradient),
  }
  for (const name of ['clearRect', 'save', 'restore', 'beginPath', 'arc', 'stroke', 'scale']) {
    ctx[name] = vi.fn()
  }
  for (const prop of ['fillStyle', 'strokeStyle', 'lineWidth', 'lineCap']) {
    ctx[prop] = ''
  }
  return { ctx, gradient }
}

/** mock canvas 节点（经 fields({ node: true, size: true }) 回传） */
function makeCanvasNode(cssWidth = 120, cssHeight = 120) {
  const { ctx, gradient } = makeMockCtx()
  const node = {
    width: 0,
    height: 0,
    getContext: vi.fn(() => ctx),
    requestAnimationFrame: vi.fn(),
    cancelAnimationFrame: vi.fn(),
  }
  return {
    node,
    ctx,
    gradient,
    fields: { node, width: cssWidth, height: cssHeight },
  }
}

/** mock SelectorQuery 链（select → fields → exec，回调同步触发） */
function makeCanvasQuery(fields: Record<string, unknown>) {
  const self = {
    select: vi.fn(() => self),
    fields: vi.fn((_opts: unknown, cb?: (res: unknown[]) => void) => {
      cb?.([fields])
      return self
    }),
    exec: vi.fn(() => self),
  }
  return self as unknown as WxSelectorQuery
}

/** wx 全局 stub（nextTick 同步执行，dpr=2 验证后备存储缩放） */
function makeWxStub() {
  return {
    getWindowInfo: () => ({ windowWidth: 375, windowHeight: 667, pixelRatio: 2 }),
    getSystemInfoSync: () => ({ windowWidth: 375, windowHeight: 667, pixelRatio: 2 }),
    nextTick: (cb: () => void) => cb(),
  }
}

/** 取 ctx 上某个被记录方法的调用参数 */
function callsOf(ctx: Record<string, unknown>, name: string): unknown[][] {
  return (ctx[name] as ReturnType<typeof vi.fn>).mock.calls as unknown[][]
}

/** drawCircleProgress 调用桥（mock ctx 为 Record 形态，经双重断言过类型关） */
function drawWith(ctx: Record<string, unknown>, props: LhCircleProgressProps): void {
  drawCircleProgress(ctx as unknown as WxCanvasContext2D, props)
}

describe('lh-circle-progress logic（视图状态映射）', () => {
  beforeEach(() => {
    vi.stubGlobal('wx', makeWxStub())
  })

  it('默认值与 LH_CIRCLE_PROGRESS_DEFAULTS 一致（对齐 share 契约）', () => {
    expect(LH_CIRCLE_PROGRESS_DEFAULTS).toMatchObject({
      size: 120,
      strokeWidth: 6,
      clockwise: true,
      startAngle: 0,
      showText: true,
      linecap: 'round',
    })
  })

  it('默认视图状态：根类名 / 取整百分号文案 / aria 兜底 / 画布尺寸', () => {
    const view = createLhCircleProgressViewState({ ...base })
    expect(view.classes).toEqual(['lh-circle-progress'])
    expect(view.text).toBe('0%')
    expect(view.ariaLabel).toBe('0%')
    expect(view.ariaValueNow).toBe(0)
    expect(view.canvasSize).toBe(120)
  })

  it('钳制：负数 → 0%，超百 → 100%（文案与 aria 值同步）', () => {
    expect(createLhCircleProgressViewState({ ...base, modelValue: -20 })).toMatchObject({
      text: '0%',
      ariaValueNow: 0,
    })
    expect(createLhCircleProgressViewState({ ...base, modelValue: 150 })).toMatchObject({
      text: '100%',
      ariaValueNow: 100,
    })
  })

  it('show-text=false：--no-text 修饰 + 文案空串（aria 兜底仍保留百分号）', () => {
    const view = createLhCircleProgressViewState({ ...base, modelValue: 60, showText: false })
    expect(view.classes).toEqual(['lh-circle-progress', 'lh-circle-progress--no-text'])
    expect(view.text).toBe('')
    expect(view.ariaLabel).toBe('60%')
    expect(view.ariaValueNow).toBe(60)
  })

  it('aria：label 优先 / 百分比文案兜底', () => {
    const custom = createLhCircleProgressViewState({ ...base, modelValue: 45, label: '上传进度' })
    expect(custom.ariaLabel).toBe('上传进度')
    expect(createLhCircleProgressViewState({ ...base, modelValue: 45 }).ariaLabel).toBe('45%')
  })
})

describe('lh-circle-progress logic（绘制色组归一）', () => {
  it('渐变色组：≥2 色保留为渐变端点；单色数组 → 单色实心', () => {
    expect(resolveArcColors(['#2B4C7C', '#5B8C5A', '#C4A35A'])).toEqual([
      '#2B4C7C',
      '#5B8C5A',
      '#C4A35A',
    ])
    expect(resolveArcColors(['#2B4C7C'])).toEqual(['#2B4C7C'])
  })

  it('去空归一：数组空串过滤；未传 / 空串 / 空数组 → 端内回退主色', () => {
    expect(resolveArcColors(['', '#5B8C5A', ''])).toEqual(['#5B8C5A'])
    expect(resolveArcColors('')).toEqual([LH_CIRCLE_PROGRESS_FALLBACK_COLORS.arc])
    expect(resolveArcColors([])).toEqual([LH_CIRCLE_PROGRESS_FALLBACK_COLORS.arc])
    expect(resolveArcColors(undefined)).toEqual([LH_CIRCLE_PROGRESS_FALLBACK_COLORS.arc])
  })

  it('resolveCircleDrawParams：缺省归一 + 非有限值回退默认', () => {
    const params = resolveCircleDrawParams({})
    expect(params).toMatchObject({
      percent: 0,
      size: 120,
      strokeWidth: 6,
      clockwise: true,
      startAngle: 0,
      showText: true,
      linecap: 'round',
      trackColor: LH_CIRCLE_PROGRESS_FALLBACK_COLORS.track,
      arcColors: [LH_CIRCLE_PROGRESS_FALLBACK_COLORS.arc],
    })
    // size / strokeWidth / startAngle 非有限值（NaN / null）回退默认，
    // 防御透传到 canvas API 导致整环不渲染
    const fallback = resolveCircleDrawParams({
      size: Number.NaN,
      strokeWidth: null,
      startAngle: undefined,
    })
    expect(fallback.size).toBe(120)
    expect(fallback.strokeWidth).toBe(6)
    expect(fallback.startAngle).toBe(0)
  })
})

describe('lh-circle-progress logic（canvas 绘制调度）', () => {
  beforeEach(() => {
    vi.stubGlobal('wx', makeWxStub())
  })

  it('重绘：清屏 + 轨道整圆 + 进度弧（默认 12 点起笔、顺时针、回退色）', () => {
    const { ctx } = makeMockCtx()
    drawWith(ctx, { ...base, modelValue: 50 })
    expect(ctx.clearRect).toHaveBeenCalledWith(0, 0, 120, 120)
    // 轨道圆：圆心 (60,60)、半径 57、整圆 0 → 2π（share 绘制不传
    // anticlockwise 形参，默认顺时针）
    const arcCalls = callsOf(ctx, 'arc')
    expect(arcCalls).toHaveLength(2)
    expect(arcCalls[0]).toEqual([60, 60, 57, 0, Math.PI * 2])
    // 进度弧 50%：起笔 -π/2（12 点钟）、扫过 π
    expect(arcCalls[1]).toEqual([60, 60, 57, -Math.PI / 2, -Math.PI / 2 + Math.PI, false])
    // 描边两次：轨道 + 弧；轨道回退色、线宽 6、端点 round
    expect(callsOf(ctx, 'stroke')).toHaveLength(2)
    expect(ctx.strokeStyle).toBe(LH_CIRCLE_PROGRESS_FALLBACK_COLORS.arc)
    expect(ctx.lineWidth).toBe(6)
    expect(ctx.lineCap).toBe('round')
  })

  it('渐变：色组 ≥2 走 createLinearGradient 并按序设 colorStop', () => {
    const { ctx, gradient } = makeMockCtx()
    drawWith(ctx, { ...base, modelValue: 80, color: ['#2B4C7C', '#5B8C5A'] })
    expect(ctx.createLinearGradient).toHaveBeenCalledWith(0, 0, 120, 120)
    expect(gradient.addColorStop).toHaveBeenCalledTimes(2)
    expect((gradient.addColorStop as ReturnType<typeof vi.fn>).mock.calls).toEqual([
      [0, '#2B4C7C'],
      [1, '#5B8C5A'],
    ])
    expect(ctx.strokeStyle).toBe(gradient)
  })

  it('clockwise=false：arc 取 counterclockwise（startRad - sweep → startRad）', () => {
    const { ctx } = makeMockCtx()
    drawWith(ctx, { ...base, modelValue: 50, clockwise: false })
    const arcCalls = callsOf(ctx, 'arc')
    expect(arcCalls[1]).toEqual([
      60,
      60,
      57,
      -Math.PI / 2 - Math.PI,
      -Math.PI / 2,
      true,
    ])
  })

  it('startAngle=90：起笔角换算为 0 弧度（3 点钟方向）', () => {
    const { ctx } = makeMockCtx()
    drawWith(ctx, { ...base, modelValue: 50, startAngle: 90 })
    const arcCalls = callsOf(ctx, 'arc')
    expect(arcCalls[1]).toEqual([60, 60, 57, 0, Math.PI, false])
  })

  it('color / track-color 自定义色直绘（不经回退色板）', () => {
    const { ctx } = makeMockCtx()
    // strokeStyle 赋值历史记录：轨道与弧各在 save/restore 对内赋值
    const strokeStyleLog: unknown[] = []
    Object.defineProperty(ctx, 'strokeStyle', {
      get() {
        return strokeStyleLog[strokeStyleLog.length - 1] ?? ''
      },
      set(value: unknown) {
        strokeStyleLog.push(value)
      },
      configurable: true,
    })
    drawWith(ctx, {
      ...base,
      modelValue: 30,
      color: '#B87800',
      trackColor: '#D9D2C7',
    })
    expect(strokeStyleLog).toEqual(['#D9D2C7', '#B87800'])
  })

  it('linecap 透传：butt 端点形状落到 canvas lineCap', () => {
    const { ctx } = makeMockCtx()
    drawWith(ctx, { ...base, modelValue: 40, linecap: 'butt' })
    expect(ctx.lineCap).toBe('butt')
  })

  it('size / stroke-width 变化参与几何换算（半径 = (size - strokeWidth) / 2）', () => {
    const { ctx } = makeMockCtx()
    drawWith(ctx, { ...base, modelValue: 100, size: 200, strokeWidth: 10 })
    const arcCalls = callsOf(ctx, 'arc')
    expect(arcCalls[0]).toEqual([100, 100, 95, 0, Math.PI * 2])
    expect(ctx.clearRect).toHaveBeenCalledWith(0, 0, 200, 200)
  })
})

describe('lh-circle-progress Component 调度模拟', () => {
  beforeEach(() => {
    vi.stubGlobal('wx', makeWxStub())
  })

  it('properties 默认值与契约一致', () => {
    const props = createLhCircleProgressOptions().properties as Record<string, { value?: unknown }>
    expect(props['model-value']?.value).toBe(0)
    expect(props.size?.value).toBe(120)
    expect(props['stroke-width']?.value).toBe(6)
    expect(props.color?.value).toBe('')
    expect(props['track-color']?.value).toBe('')
    expect(props.clockwise?.value).toBe(true)
    expect(props['start-angle']?.value).toBe(0)
    expect(props['show-text']?.value).toBe(true)
    expect(props.format?.value).toBe(null)
    expect(props.linecap?.value).toBe('round')
    expect(props.label?.value).toBe('')
  })

  it('attached 产出首屏视图数据（文字 / 类名 / aria，canvas 待 ready）', () => {
    const options = createLhCircleProgressOptions()
    const inst = mount(options, { 'model-value': 60 })
    const data = inst.data as Record<string, unknown>
    expect(data.classes).toEqual(['lh-circle-progress'])
    expect(data.text).toBe('60%')
    expect(data.ariaLabel).toBe('60%')
    expect(data.ariaValueNow).toBe(60)
    expect(data.canvasSize).toBe(120)
    // canvas 句柄为非响应式字段，ready 前不持有上下文
    expect((inst as unknown as { ctx: unknown }).ctx).toBeNull()
  })

  it('ready → SelectorQuery 取 canvas 节点 + dpr 后备存储 + 首绘', () => {
    const options = createLhCircleProgressOptions()
    const canvas = makeCanvasNode(120, 120)
    const query = makeCanvasQuery(canvas.fields)
    const inst = mount(options, { 'model-value': 50 }, query, true)
    // dpr=2：后备存储 = CSS 尺寸 × dpr，ctx 按逻辑像素绘制
    expect(canvas.node.width).toBe(240)
    expect(canvas.node.height).toBe(240)
    expect(callsOf(canvas.ctx, 'scale')[0]).toEqual([2, 2])
    // 首绘：轨道整圆 + 进度弧两次描边
    expect(callsOf(canvas.ctx, 'stroke')).toHaveLength(2)
    expect(callsOf(canvas.ctx, 'arc')).toHaveLength(2)
    // 查询锚点为实例唯一 canvasId
    expect((query as unknown as { select: ReturnType<typeof vi.fn> }).select).toHaveBeenCalledWith(
      `#${(inst as unknown as { canvasId: string }).canvasId}`,
    )
  })

  it('ready 时 canvas 节点获取失败：告警且不抛错（降级口径）', () => {
    const options = createLhCircleProgressOptions()
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    const query = makeCanvasQuery({ node: undefined, width: undefined })
    expect(() => mount(options, {}, query, true)).not.toThrow()
    expect(warn).toHaveBeenCalledWith(
      '[lh-ui] lh-circle-progress canvas 节点获取失败，进度环未渲染',
    )
    warn.mockRestore()
  })

  it('observers 联动：model-value 变化 → 视图状态重算 + canvas 重绘', () => {
    const options = createLhCircleProgressOptions()
    const canvas = makeCanvasNode(120, 120)
    const inst = mount(options, { 'model-value': 50 }, makeCanvasQuery(canvas.fields), true)
    expect((inst.data as { text: string }).text).toBe('50%')
    const strokes = callsOf(canvas.ctx, 'stroke').length
    patchProps(inst, options, { 'model-value': 75 })
    expect((inst.data as { text: string }).text).toBe('75%')
    expect((inst.data as { ariaValueNow: number }).ariaValueNow).toBe(75)
    // nextTick 合流后重绘：再两次描边（轨道 + 弧）
    expect(callsOf(canvas.ctx, 'stroke').length).toBe(strokes + 2)
  })

  it('observers 联动：size 变化 → 重建 canvas 后备存储后重绘', () => {
    const options = createLhCircleProgressOptions()
    const canvas = makeCanvasNode(120, 120)
    const query = makeCanvasQuery(canvas.fields)
    const inst = mount(options, {}, query, true)
    expect(canvas.node.width).toBe(240)
    // 模拟重新度量：size 变化后布局重排，节点尺寸更新为 160
    canvas.fields.width = 160
    canvas.fields.height = 160
    patchProps(inst, options, { size: 160 })
    // 视图尺寸立即更新；size 变化触发 initCanvas 重建后备存储
    expect((inst.data as { canvasSize: number }).canvasSize).toBe(160)
    expect(canvas.node.width).toBe(320)
    expect((query as unknown as { select: ReturnType<typeof vi.fn> }).select).toHaveBeenCalledTimes(
      2,
    )
  })

  it('observers 联动：color / clockwise / start-angle 变化重绘（弧形态切换）', () => {
    const options = createLhCircleProgressOptions()
    const canvas = makeCanvasNode(120, 120)
    const inst = mount(options, { 'model-value': 50 }, makeCanvasQuery(canvas.fields), true)
    const arcCalls = callsOf(canvas.ctx, 'arc')
    expect(arcCalls[1]).toEqual([60, 60, 57, -Math.PI / 2, Math.PI / 2, false])
    patchProps(inst, options, { clockwise: false })
    const redrawArcCalls = callsOf(canvas.ctx, 'arc')
    // 重绘后最近一次弧调用为逆时针口径
    expect(redrawArcCalls[redrawArcCalls.length - 1]).toEqual([
      60,
      60,
      57,
      -Math.PI / 2 - Math.PI,
      -Math.PI / 2,
      true,
    ])
  })

  it('observers 联动：show-text=false 仅重算视图状态（--no-text 修饰）', () => {
    const options = createLhCircleProgressOptions()
    const canvas = makeCanvasNode(120, 120)
    const inst = mount(options, { 'model-value': 60 }, makeCanvasQuery(canvas.fields), true)
    patchProps(inst, options, { 'show-text': false })
    const data = inst.data as { classes: string[]; text: string }
    expect(data.classes).toContain('lh-circle-progress--no-text')
    expect(data.text).toBe('')
  })

  it('无事件产出（组件不抛 circle-progress 事件）', () => {
    const options = createLhCircleProgressOptions()
    const inst = mount(options, { 'model-value': 50 })
    expect(inst.events).toEqual([])
  })
})
