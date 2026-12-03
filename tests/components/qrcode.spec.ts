/**
 * lh-qrcode 单测：端侧 logic 胶水 + Component 调度模拟（canvas mock）
 *
 * - logic 层：视图状态映射（类名 / 画布尺寸 / aria）、buildDrawParams
 *   归一（level / version / margin / 回退色板）、drawQrcode 的 canvas
 *   绘制调度（底色铺面 + 逐深色模块 fillRect）、clearQrcode 空态清空
 * - Component 层：properties 默认值、attached 首屏视图数据、ready 经
 *   SelectorQuery `.node()` 取 canvas 上下文（对齐 lh-chart / lh-circle-progress
 *   测试口径 mock）后首绘、observers 联动重绘 / size 变化重建后备存储、
 *   空 value 空态清空、超容量 try/catch 降级空态（告警不抛错）
 *
 * share core 的编码器（自研纯 JS，零第三方依赖）矩阵正确性由 share 仓
 * 单测覆盖，此处只测端侧包装与调度消费（fillRect 计数 ≈ 深色模块数 + 1
 * 条底色铺面，矩阵内容不经由端侧重算）。无事件、无内部态（canvas 句柄
 * 为非响应式字段）。
 */
import { beforeEach, describe, expect, it, vi } from 'vitest'
import {
  buildDrawParams,
  clearQrcode,
  createLhQrcodeViewState,
  drawQrcode,
} from '../../src/components/lh-qrcode/logic'
import { createLhQrcodeOptions } from '../../src/components/lh-qrcode/lh-qrcode'
import {
  LH_QRCODE_DEFAULTS,
  LH_QRCODE_FALLBACK_COLORS,
} from '../../src/components/lh-qrcode/types'
import type { WxComponentOptions, WxComponentInstance } from '../../src/types/wx'
import type { LhQrcodeProps } from '../../src/components/lh-qrcode/types'
import {
  countQrcodeDarkModules,
  encodeQrcode,
} from '@lh-ui/share/lib/core/qrcode/logic'

const base: LhQrcodeProps = { ...LH_QRCODE_DEFAULTS }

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
  const ctx: Record<string, unknown> = {}
  for (const name of ['fillRect', 'clearRect', 'scale']) {
    ctx[name] = vi.fn()
  }
  for (const prop of ['fillStyle', 'strokeStyle']) {
    ctx[prop] = ''
  }
  return ctx
}

/** mock canvas 节点（经 fields({ node: true, size: true }) 回传） */
function makeCanvasNode(cssWidth = 120, cssHeight = 120) {
  const ctx = makeMockCtx()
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

/** fillRect 调用断言（cell 为 size / total 的浮点商，按元素 toBeCloseTo 容差） */
function expectFillRect(call: unknown[], expected: number[]): void {
  expect(call).toHaveLength(expected.length)
  for (let i = 0; i < expected.length; i++) {
    expect(call[i] as number).toBeCloseTo(expected[i], 5)
  }
}

/** drawQrcode / 组件绘制调用桥（mock ctx 为 Record 形态，经双重断言过类型关） */
function drawWith(
  ctx: Record<string, unknown>,
  matrix: ReturnType<typeof encodeQrcode>,
  props: LhQrcodeProps,
): void {
  drawQrcode(ctx as unknown as WxCanvasContext2D, matrix, buildDrawParams(props))
}

describe('lh-qrcode logic（视图状态映射）', () => {
  beforeEach(() => {
    vi.stubGlobal('wx', makeWxStub())
  })

  it('默认值与 LH_QRCODE_DEFAULTS 一致（对齐 share 契约）', () => {
    expect(LH_QRCODE_DEFAULTS).toMatchObject({
      value: '',
      level: 'M',
      version: 0,
      margin: 4,
      color: '',
      bgColor: '',
      size: 120,
      label: '',
    })
  })

  it('默认视图状态：根类名 / 画布尺寸 / aria 以 value 兜底', () => {
    const view = createLhQrcodeViewState({ ...base, value: 'https://lhgb.top' })
    expect(view.classes).toEqual(['lh-qrcode'])
    expect(view.canvasSize).toBe(120)
    expect(view.ariaLabel).toBe('https://lhgb.top')
  })

  it('aria：label 优先 / value 兜底 / 空 value 为空串', () => {
    expect(createLhQrcodeViewState({ ...base, value: 'x', label: '扫码支付' }).ariaLabel).toBe(
      '扫码支付',
    )
    expect(createLhQrcodeViewState({ ...base, value: 'x' }).ariaLabel).toBe('x')
    expect(createLhQrcodeViewState({ ...base }).ariaLabel).toBe('')
  })

  it('size 透传到画布尺寸（视图状态）', () => {
    expect(createLhQrcodeViewState({ ...base, size: 200 }).canvasSize).toBe(200)
  })
})

describe('lh-qrcode logic（绘制参数归一）', () => {
  beforeEach(() => {
    vi.stubGlobal('wx', makeWxStub())
  })

  it('buildDrawParams：缺省归一（level M / version 0 / margin 4 / 回退色板）', () => {
    const params = buildDrawParams({})
    expect(params).toMatchObject({
      value: '',
      level: 'M',
      version: 0,
      margin: 4,
      color: LH_QRCODE_FALLBACK_COLORS.color,
      bgColor: LH_QRCODE_FALLBACK_COLORS.bgColor,
      size: 120,
    })
  })

  it('buildDrawParams：自定义 level / version / margin / 色板透传', () => {
    const params = buildDrawParams({
      value: 'lh-ui',
      level: 'H',
      version: 5,
      margin: 2,
      color: '#B87800',
      bgColor: '#F5F0E8',
      size: 200,
    })
    expect(params).toMatchObject({
      level: 'H',
      version: 5,
      margin: 2,
      color: '#B87800',
      bgColor: '#F5F0E8',
      size: 200,
    })
  })

  it('buildDrawParams：非法值回退默认（version / margin / size 非有限值）', () => {
    const params = buildDrawParams({ version: NaN, margin: null, size: Number.NaN })
    expect(params.version).toBe(0)
    expect(params.margin).toBe(4)
    expect(params.size).toBe(120)
  })

  it('level / version / margin 透传到编码矩阵（端侧参数 → share encodeQrcode）', () => {
    expect(encodeQrcode('lh-ui', { level: 'H', version: 0, margin: 4 }).level).toBe('H')
    expect(encodeQrcode('lh-ui', { version: 10, margin: 4 }).size).toBe(4 * 10 + 17)
    const matrix = encodeQrcode('lh-ui', { version: 0, margin: 2 })
    expect(matrix.margin).toBe(2)
    // version=0：自动选最小可容纳版本（5 字节 → v1）
    expect(matrix.version).toBe(1)
  })
})

describe('lh-qrcode logic（canvas 绘制调度）', () => {
  beforeEach(() => {
    vi.stubGlobal('wx', makeWxStub())
  })

  it('重绘：底色铺面 + 逐深色模块 fillRect（计数 = 深色模块数 + 1）', () => {
    const ctx = makeMockCtx()
    const matrix = encodeQrcode('lh-ui', { level: 'M', version: 0, margin: 4 })
    drawWith(ctx, matrix, { ...base, value: 'lh-ui' })
    const fillCalls = callsOf(ctx, 'fillRect')
    const dark = countQrcodeDarkModules(matrix)
    expect(fillCalls).toHaveLength(dark + 1)
    // 首条为底色铺面：覆盖整张画布（total × cell = size，浮点容差）
    expectFillRect(fillCalls[0], [0, 0, 120, 120])
    // fillStyle 赋值历史：底色 → 模块色
    expect(ctx.fillStyle).toBe(LH_QRCODE_FALLBACK_COLORS.color)
  })

  it('默认色板：fillStyle 先回退底色后回退模块色', () => {
    const ctx = makeMockCtx()
    const fillStyleLog: unknown[] = []
    Object.defineProperty(ctx, 'fillStyle', {
      get() {
        return fillStyleLog[fillStyleLog.length - 1] ?? ''
      },
      set(value: unknown) {
        fillStyleLog.push(value)
      },
      configurable: true,
    })
    drawWith(ctx, encodeQrcode('lh-ui'), { ...base, value: 'lh-ui' })
    expect(fillStyleLog).toEqual([LH_QRCODE_FALLBACK_COLORS.bgColor, LH_QRCODE_FALLBACK_COLORS.color])
  })

  it('color / bg-color 自定义色直绘（不经回退色板）', () => {
    const ctx = makeMockCtx()
    const fillStyleLog: unknown[] = []
    Object.defineProperty(ctx, 'fillStyle', {
      get() {
        return fillStyleLog[fillStyleLog.length - 1] ?? ''
      },
      set(value: unknown) {
        fillStyleLog.push(value)
      },
      configurable: true,
    })
    drawWith(ctx, encodeQrcode('lh-ui'), {
      ...base,
      value: 'lh-ui',
      color: '#B87800',
      bgColor: '#F5F0E8',
    })
    expect(fillStyleLog).toEqual(['#F5F0E8', '#B87800'])
  })

  it('margin 透传：首个深色模块（矩阵 0,0）落在 (margin × cell, margin × cell)', () => {
    const ctx = makeMockCtx()
    const matrix = encodeQrcode('lh-ui', { margin: 4 })
    drawWith(ctx, matrix, { ...base, value: 'lh-ui' })
    const cell = 120 / (matrix.size + 8)
    const fillCalls = callsOf(ctx, 'fillRect')
    // 深色模块从 (0,0) 起（定位图案），绘制坐标含静默区偏移
    const [x, y, w, h] = fillCalls[1] as number[]
    expect(x).toBeCloseTo(4 * cell)
    expect(y).toBeCloseTo(4 * cell)
    expect(w).toBeCloseTo(cell)
    expect(h).toBeCloseTo(cell)
  })

  it('size 变化：cell 随画布尺寸缩放（底色铺面覆盖新尺寸）', () => {
    const ctx = makeMockCtx()
    const matrix = encodeQrcode('lh-ui')
    drawWith(ctx, matrix, { ...base, value: 'lh-ui', size: 240 })
    // cell = 240 / (21 + 8)；底色铺面 = 240 × 240（浮点容差）
    expectFillRect(callsOf(ctx, 'fillRect')[0], [0, 0, 240, 240])
    const cell = 240 / (matrix.size + 8)
    expect(callsOf(ctx, 'fillRect')[1][2] as number).toBeCloseTo(cell, 5)
  })

  it('clearQrcode：clearRect 整个画布逻辑区域', () => {
    const ctx = makeMockCtx()
    clearQrcode(ctx as unknown as WxCanvasContext2D, 160)
    expect(ctx.clearRect).toHaveBeenCalledWith(0, 0, 160, 160)
    expect(ctx.fillRect).not.toHaveBeenCalled()
  })
})

describe('lh-qrcode Component 调度模拟', () => {
  beforeEach(() => {
    vi.stubGlobal('wx', makeWxStub())
  })

  it('properties 默认值与契约一致', () => {
    const props = createLhQrcodeOptions().properties as Record<string, { value?: unknown }>
    expect(props.value?.value).toBe('')
    expect(props.level?.value).toBe('M')
    expect(props.version?.value).toBe(0)
    expect(props.margin?.value).toBe(4)
    expect(props.color?.value).toBe('')
    expect(props['bg-color']?.value).toBe('')
    expect(props.size?.value).toBe(120)
    expect(props.label?.value).toBe('')
  })

  it('attached 产出首屏视图数据（类名 / 画布尺寸 / aria，canvas 待 ready）', () => {
    const options = createLhQrcodeOptions()
    const inst = mount(options, { value: 'lh-ui' })
    const data = inst.data as Record<string, unknown>
    expect(data.classes).toEqual(['lh-qrcode'])
    expect(data.canvasSize).toBe(120)
    expect(data.ariaLabel).toBe('lh-ui')
    // canvas 句柄为非响应式字段，ready 前不持有上下文
    expect((inst as unknown as { ctx: unknown }).ctx).toBeNull()
  })

  it('ready → SelectorQuery 取 canvas 节点 + dpr 后备存储 + 首绘', () => {
    const options = createLhQrcodeOptions()
    const canvas = makeCanvasNode(120, 120)
    const query = makeCanvasQuery(canvas.fields)
    const inst = mount(options, { value: 'lh-ui' }, query, true)
    // dpr=2：后备存储 = CSS 尺寸 × dpr，ctx 按逻辑像素绘制
    expect(canvas.node.width).toBe(240)
    expect(canvas.node.height).toBe(240)
    expect(callsOf(canvas.ctx, 'scale')[0]).toEqual([2, 2])
    // 首绘：底色铺面 + 逐深色模块 fillRect（计数 = 深色模块数 + 1）
    const matrix = encodeQrcode('lh-ui')
    const fillCalls = callsOf(canvas.ctx, 'fillRect')
    expect(fillCalls).toHaveLength(countQrcodeDarkModules(matrix) + 1)
    expectFillRect(fillCalls[0], [0, 0, 120, 120])
    // 查询锚点为实例唯一 canvasId
    expect((query as unknown as { select: ReturnType<typeof vi.fn> }).select).toHaveBeenCalledWith(
      `#${(inst as unknown as { canvasId: string }).canvasId}`,
    )
  })

  it('ready 时 canvas 节点获取失败：告警且不抛错（降级口径）', () => {
    const options = createLhQrcodeOptions()
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    const query = makeCanvasQuery({ node: undefined, width: undefined })
    expect(() => mount(options, { value: 'lh-ui' }, query, true)).not.toThrow()
    expect(warn).toHaveBeenCalledWith('[lh-ui] lh-qrcode canvas 节点获取失败，二维码未渲染')
    warn.mockRestore()
  })

  it('observers 联动：value 变化 → 视图状态重算 + canvas 重绘', () => {
    const options = createLhQrcodeOptions()
    const canvas = makeCanvasNode(120, 120)
    const inst = mount(options, { value: 'lh-ui' }, makeCanvasQuery(canvas.fields), true)
    expect((inst.data as { ariaLabel: string }).ariaLabel).toBe('lh-ui')
    const draws = callsOf(canvas.ctx, 'fillRect').length
    patchProps(inst, options, { value: 'https://lhgb.top' })
    expect((inst.data as { ariaLabel: string }).ariaLabel).toBe('https://lhgb.top')
    // nextTick 合流后重绘：fillRect 计数与新矩阵深色模块数 + 1 一致
    const matrix = encodeQrcode('https://lhgb.top')
    expect(callsOf(canvas.ctx, 'fillRect').length).toBe(draws + countQrcodeDarkModules(matrix) + 1)
  })

  it('observers 联动：margin 透传（静默区偏移随 margin 变化）', () => {
    const options = createLhQrcodeOptions()
    const canvas = makeCanvasNode(120, 120)
    const inst = mount(options, { value: 'lh-ui' }, makeCanvasQuery(canvas.fields), true)
    const matrixDefault = encodeQrcode('lh-ui', { margin: 4 })
    const cellDefault = 120 / (matrixDefault.size + 8)
    const before = callsOf(canvas.ctx, 'fillRect')[1] as number[]
    expect(before[0]).toBeCloseTo(4 * cellDefault)
    expect(before[1]).toBeCloseTo(4 * cellDefault)
    expect(before[2]).toBeCloseTo(cellDefault)
    const draws = callsOf(canvas.ctx, 'fillRect').length
    patchProps(inst, options, { margin: 2 })
    const matrixMargin2 = encodeQrcode('lh-ui', { margin: 2 })
    const cell2 = 120 / (matrixMargin2.size + 4)
    // 重绘后第二次绘制的首模块调用为 margin=2 口径（偏移 2 × cell）：
    // 索引 draws = 第二次底色铺面，draws + 1 = 首个深色模块
    const after = callsOf(canvas.ctx, 'fillRect')[draws + 1] as number[]
    expect(after[0]).toBeCloseTo(2 * cell2)
    expect(after[1]).toBeCloseTo(2 * cell2)
    expect(after[2]).toBeCloseTo(cell2)
  })

  it('observers 联动：level 变化触发重绘（纠错级别透传到编码矩阵）', () => {
    const options = createLhQrcodeOptions()
    const canvas = makeCanvasNode(120, 120)
    const inst = mount(options, { value: 'lh-ui' }, makeCanvasQuery(canvas.fields), true)
    const draws = callsOf(canvas.ctx, 'fillRect').length
    patchProps(inst, options, { level: 'H' })
    // 重绘发生：第二次绘制的底色铺面出现在原序列之后（浮点容差）
    expectFillRect(callsOf(canvas.ctx, 'fillRect')[draws], [0, 0, 120, 120])
    // fillRect 总数 = 首绘（M 矩阵）+ 重绘（H 矩阵）两次底色 + 深色模块
    const matrixH = encodeQrcode('lh-ui', { level: 'H' })
    const matrixM = encodeQrcode('lh-ui', { level: 'M' })
    expect(callsOf(canvas.ctx, 'fillRect').length).toBe(
      draws + countQrcodeDarkModules(matrixH) + 1,
    )
    expect(countQrcodeDarkModules(matrixH)).not.toBe(countQrcodeDarkModules(matrixM))
  })

  it('observers 联动：size 变化 → 重建 canvas 后备存储后重绘', () => {
    const options = createLhQrcodeOptions()
    const canvas = makeCanvasNode(120, 120)
    const query = makeCanvasQuery(canvas.fields)
    const inst = mount(options, { value: 'lh-ui' }, query, true)
    expect(canvas.node.width).toBe(240)
    // 模拟重新度量：size 变化后布局重排，节点尺寸更新为 160
    canvas.fields.width = 160
    canvas.fields.height = 160
    patchProps(inst, options, { size: 160 })
    // 视图尺寸立即更新；size 变化触发 initCanvas 重建后备存储
    expect((inst.data as { canvasSize: number }).canvasSize).toBe(160)
    expect(canvas.node.width).toBe(320)
    expect((query as unknown as { select: ReturnType<typeof vi.fn> }).select).toHaveBeenCalledTimes(2)
  })

  it('空 value 空态：ready 后清空画布（clearRect，无 fillRect）', () => {
    const options = createLhQrcodeOptions()
    const canvas = makeCanvasNode(120, 120)
    mount(options, {}, makeCanvasQuery(canvas.fields), true)
    expect(canvas.ctx.clearRect).toHaveBeenCalledWith(0, 0, 120, 120)
    expect(canvas.ctx.fillRect).not.toHaveBeenCalled()
  })

  it('超容量降级：encodeQrcode 抛错 → try/catch 守卫清空画布并告警（不抛错）', () => {
    const options = createLhQrcodeOptions()
    const canvas = makeCanvasNode(120, 120)
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    // 3000 字节超出 v40-M 容量（2331 字节）
    expect(() =>
      mount(options, { value: 'A'.repeat(3000) }, makeCanvasQuery(canvas.fields), true),
    ).not.toThrow()
    expect(canvas.ctx.clearRect).toHaveBeenCalledWith(0, 0, 120, 120)
    expect(canvas.ctx.fillRect).not.toHaveBeenCalled()
    expect(warn).toHaveBeenCalledTimes(1)
    expect((warn.mock.calls[0]?.[0] as string).startsWith('[lh-ui] lh-qrcode 编码失败')).toBe(true)
    warn.mockRestore()
  })

  it('color / bg-color 传参：fillStyle 赋值历史为先底色后模块色', () => {
    const options = createLhQrcodeOptions()
    const canvas = makeCanvasNode(120, 120)
    const fillStyleLog: unknown[] = []
    Object.defineProperty(canvas.ctx, 'fillStyle', {
      get() {
        return fillStyleLog[fillStyleLog.length - 1] ?? ''
      },
      set(value: unknown) {
        fillStyleLog.push(value)
      },
      configurable: true,
    })
    mount(
      options,
      { value: 'lh-ui', color: '#B87800', 'bg-color': '#F5F0E8' },
      makeCanvasQuery(canvas.fields),
      true,
    )
    expect(fillStyleLog).toEqual(['#F5F0E8', '#B87800'])
  })

  it('无障碍：label 优先落到根节点 aria-label', () => {
    const options = createLhQrcodeOptions()
    const inst = mount(options, { value: 'lh-ui', label: '扫码支付' })
    expect((inst.data as { ariaLabel: string }).ariaLabel).toBe('扫码支付')
  })

  it('无事件产出（组件不抛 qrcode 事件）', () => {
    const options = createLhQrcodeOptions()
    const inst = mount(options, { value: 'lh-ui' })
    expect(inst.events).toEqual([])
  })
})
