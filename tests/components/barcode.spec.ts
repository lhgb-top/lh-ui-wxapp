/**
 * lh-barcode 单测：端侧 logic 胶水 + Component 调度模拟（canvas mock）
 *
 * - logic 层：视图状态映射（类名 / 画布尺寸 / 可读文字 / aria）、
 *   buildDrawParams 归一（制式 / 条高 / 静区 / 回退色板）、drawBarcode
 *   的 canvas 绘制调度（底色铺面 + 逐条模块 fillRect）、clearBarcode 空态清空
 * - Component 层：properties 默认值、attached 首屏视图数据、ready 经
 *   SelectorQuery `.node()` 取 canvas 上下文（对齐 lh-qrcode 测试口径 mock）
 *   后首绘、observers 联动重绘 / 宽度变化重建后备存储、空 value 空态
 *   清空、编码失败（超 ASCII / EAN13 校验失败）try/catch 降级空态
 *
 * share core/barcode 的编码器（CODE128 A/B/C 子集择优 + mod 103 校验位 /
 * EAN-13 三套编码，标准数据自研实现，零第三方依赖）模块位正确性由 share
 * 仓单测覆盖，此处只测端侧包装与调度消费（fillRect 计数 = 暗模块数 + 1
 * 条底色铺面）。无事件、纯受控（canvas 句柄为非响应式字段）。
 */
import { beforeEach, describe, expect, it, vi } from 'vitest'
import {
  buildBarcodeDrawParams,
  clearBarcode,
  createLhBarcodeViewState,
  drawBarcode,
} from '../../src/components/lh-barcode/logic'
import { createLhBarcodeOptions } from '../../src/components/lh-barcode/lh-barcode'
import {
  LH_BARCODE_CELL,
  LH_BARCODE_DEFAULTS,
  LH_BARCODE_FALLBACK_COLORS,
} from '../../src/components/lh-barcode/types'
import type { WxComponentOptions, WxComponentInstance } from '../../src/types/wx'
import type { LhBarcodeProps } from '../../src/components/lh-barcode/types'
import {
  canEncodeCode128,
  canEncodeEan13,
  countBarcodeDarkModules,
  encodeBarcode,
} from '@lh-ui/share/lib/core/barcode/logic'

const base: LhBarcodeProps = { ...LH_BARCODE_DEFAULTS }

/** 模拟组件实例（行为对齐 runtime-smoke 的 FakeInstance + canvas 查询） */
interface FakeInstance extends WxComponentInstance {
  events: Array<{ name: string; detail?: Record<string, unknown> }>
  query: WxSelectorQuery | null
}

/** 挂载组件：properties 默认值注入 → 方法绑定 → attached（→ ready 可选） */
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
  ctx.fillStyle = ''
  return ctx
}

/** mock canvas 节点（经 fields({ node: true, size: true }) 回传） */
function makeCanvasNode(cssWidth: number, cssHeight = 64) {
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

/** CODE128 'lh-ui' 的模块数与画布宽（视图状态断言基准） */
const CODE128_MODULES = encodeBarcode('lh-ui').modules
const CODE128_CANVAS_WIDTH = CODE128_MODULES * LH_BARCODE_CELL

describe('lh-barcode logic（视图状态映射）', () => {
  beforeEach(() => {
    vi.stubGlobal('wx', makeWxStub())
  })

  it('默认值与 LH_BARCODE_DEFAULTS 一致（对齐 share 契约）', () => {
    expect(LH_BARCODE_DEFAULTS).toMatchObject({
      type: 'CODE128',
      height: 64,
      margin: 10,
      showText: false,
    })
    expect(LH_BARCODE_CELL).toBe(2)
    expect(LH_BARCODE_FALLBACK_COLORS).toEqual({ color: '#1D2129', bgColor: '#FFFFFF' })
  })

  it('默认视图状态：空 value 空态（画布宽 0，aria 兜底）', () => {
    const view = createLhBarcodeViewState({ ...base })
    expect(view.classes).toEqual(['lh-barcode'])
    expect(view.canvasWidth).toBe(0)
    expect(view.canvasHeight).toBe(64)
    expect(view.barcodeText).toBe('')
    expect(view.ariaLabel).toBe('lh-barcode')
  })

  it('CODE128 视图状态：画布宽 = 模块数 × cell，aria 为 value', () => {
    const view = createLhBarcodeViewState({ ...base, value: 'lh-ui' })
    expect(view.canvasWidth).toBe(CODE128_CANVAS_WIDTH)
    expect(view.canvasHeight).toBe(64)
    expect(view.ariaLabel).toBe('lh-ui')
    // showText 缺省 false：不渲染可读文字
    expect(view.barcodeText).toBe('')
    const withText = createLhBarcodeViewState({ ...base, value: 'lh-ui', showText: true })
    expect(withText.barcodeText).toBe('lh-ui')
  })

  it('EAN13 视图状态：12 位输入补校验位，可读文字为 13 位数字', () => {
    const view = createLhBarcodeViewState({
      ...base,
      value: '690123456789',
      type: 'EAN13',
      showText: true,
    })
    expect(view.canvasWidth).toBe(encodeBarcode('690123456789', { type: 'EAN13' }).modules * LH_BARCODE_CELL)
    expect(view.barcodeText).toBe('6901234567892')
    expect(view.ariaLabel).toBe('690123456789')
    // 可编码校验（share canEncodeEan13 真源）
    expect(canEncodeEan13('690123456789')).toBe(true)
    expect(canEncodeEan13('6901234567892')).toBe(true)
    expect(canEncodeEan13('6901234567893')).toBe(false)
  })

  it('编码异常不抛错：CODE128 中文 → 空态（视图层守卫，绘制调度另行告警）', () => {
    expect(() => createLhBarcodeViewState({ ...base, value: '中文内容' })).not.toThrow()
    expect(createLhBarcodeViewState({ ...base, value: '中文内容' }).canvasWidth).toBe(0)
    // share canEncodeCode128 真源
    expect(canEncodeCode128('lh-ui')).toBe(true)
    expect(canEncodeCode128('中文')).toBe(false)
    expect(() => encodeBarcode('中文', { type: 'CODE128' })).toThrow(RangeError)
  })
})

describe('lh-barcode logic（绘制参数归一）', () => {
  beforeEach(() => {
    vi.stubGlobal('wx', makeWxStub())
  })

  it('buildDrawParams：缺省归一（CODE128 / 高 64 / 静区 10 / 回退色板）', () => {
    const params = buildBarcodeDrawParams({})
    expect(params).toMatchObject({
      value: '',
      type: 'CODE128',
      height: 64,
      margin: 10,
      color: LH_BARCODE_FALLBACK_COLORS.color,
      bgColor: LH_BARCODE_FALLBACK_COLORS.bgColor,
      cell: LH_BARCODE_CELL,
      showText: false,
    })
  })

  it('buildDrawParams：自定义制式 / 条高 / 静区 / 色板透传', () => {
    const params = buildBarcodeDrawParams({
      value: '690123456789',
      type: 'EAN13',
      height: 80,
      margin: 4,
      color: '#B87800',
      bgColor: '#F5F0E8',
      showText: true,
    })
    expect(params).toMatchObject({
      type: 'EAN13',
      height: 80,
      margin: 4,
      color: '#B87800',
      bgColor: '#F5F0E8',
      showText: true,
    })
  })

  it('buildDrawParams：非法值回退默认（height / margin 非有限值，margin 负数归 0）', () => {
    const params = buildBarcodeDrawParams({ height: NaN, margin: null })
    expect(params.height).toBe(64)
    expect(params.margin).toBe(10)
    expect(buildBarcodeDrawParams({ margin: -3 }).margin).toBe(0)
  })
})

describe('lh-barcode logic（canvas 绘制调度）', () => {
  beforeEach(() => {
    vi.stubGlobal('wx', makeWxStub())
  })

  it('重绘：底色铺面 + 逐条模块 fillRect（计数 = 暗模块数 + 1）', () => {
    const ctx = makeMockCtx()
    const result = encodeBarcode('lh-ui')
    const params = buildBarcodeDrawParams({ value: 'lh-ui' })
    drawBarcode(ctx as unknown as WxCanvasContext2D, result, {
      ...params,
      canvasWidth: CODE128_CANVAS_WIDTH,
    })
    const fillCalls = callsOf(ctx, 'fillRect')
    const dark = countBarcodeDarkModules(result)
    expect(fillCalls).toHaveLength(dark + 1)
    // 首条为底色铺面：覆盖整张画布（模块数 × cell × 条高）
    expect(fillCalls[0]).toEqual([0, 0, CODE128_CANVAS_WIDTH, 64])
    // fillStyle 赋值历史：底色 → 条色
    expect(ctx.fillStyle).toBe(LH_BARCODE_FALLBACK_COLORS.color)
  })

  it('条模块几何：第 i 个模块落在 (i × cell, 0)，宽 cell 高条高', () => {
    const ctx = makeMockCtx()
    const result = encodeBarcode('lh-ui')
    const params = buildBarcodeDrawParams({ value: 'lh-ui' })
    drawBarcode(ctx as unknown as WxCanvasContext2D, result, {
      ...params,
      canvasWidth: CODE128_CANVAS_WIDTH,
    })
    const fillCalls = callsOf(ctx, 'fillRect')
    // 首个条模块（模块位首个 1，前面的静区 / 空白位不产生 fillRect）
    const firstDarkIndex = result.bits.indexOf(1)
    const call = fillCalls[1] as number[]
    expect(call).toEqual([firstDarkIndex * LH_BARCODE_CELL, 0, LH_BARCODE_CELL, 64])
  })

  it('clearBarcode：clearRect 整个画布逻辑区域', () => {
    const ctx = makeMockCtx()
    const params = buildBarcodeDrawParams({ value: 'lh-ui' })
    clearBarcode(ctx as unknown as WxCanvasContext2D, {
      ...params,
      canvasWidth: CODE128_CANVAS_WIDTH,
    })
    expect(ctx.clearRect).toHaveBeenCalledWith(0, 0, CODE128_CANVAS_WIDTH, 64)
    expect(ctx.fillRect).not.toHaveBeenCalled()
  })
})

describe('lh-barcode Component 调度模拟', () => {
  beforeEach(() => {
    vi.stubGlobal('wx', makeWxStub())
  })

  it('properties 默认值与契约一致', () => {
    const props = createLhBarcodeOptions().properties as Record<string, { value?: unknown }>
    expect(props.value?.value).toBe('')
    expect(props.type?.value).toBe('CODE128')
    expect(props.height?.value).toBe(64)
    expect(props.margin?.value).toBe(10)
    expect(props.color?.value).toBe('')
    expect(props['bg-color']?.value).toBe('')
    expect(props['show-text']?.value).toBe(false)
  })

  it('attached 产出首屏视图数据（画布尺寸 / 可读文字 / aria，canvas 待 ready）', () => {
    const options = createLhBarcodeOptions()
    const inst = mount(options, { value: 'lh-ui', 'show-text': true })
    const data = inst.data as Record<string, unknown>
    expect(data.classes).toEqual(['lh-barcode'])
    expect(data.canvasWidth).toBe(CODE128_CANVAS_WIDTH)
    expect(data.canvasHeight).toBe(64)
    expect(data.barcodeText).toBe('lh-ui')
    expect(data.ariaLabel).toBe('lh-ui')
    // canvas 句柄为非响应式字段，ready 前不持有上下文
    expect((inst as unknown as { ctx: unknown }).ctx).toBeNull()
  })

  it('ready → SelectorQuery 取 canvas 节点 + dpr 后备存储 + 首绘', () => {
    const options = createLhBarcodeOptions()
    const canvas = makeCanvasNode(CODE128_CANVAS_WIDTH, 64)
    const query = makeCanvasQuery(canvas.fields)
    const inst = mount(options, { value: 'lh-ui' }, query, true)
    // dpr=2：后备存储 = CSS 尺寸 × dpr，ctx 按逻辑像素绘制
    expect(canvas.node.width).toBe(CODE128_CANVAS_WIDTH * 2)
    expect(canvas.node.height).toBe(128)
    expect(callsOf(canvas.ctx, 'scale')[0]).toEqual([2, 2])
    // 首绘：底色铺面 + 逐条模块 fillRect（计数 = 暗模块数 + 1）
    const result = encodeBarcode('lh-ui')
    const fillCalls = callsOf(canvas.ctx, 'fillRect')
    expect(fillCalls).toHaveLength(countBarcodeDarkModules(result) + 1)
    expect(fillCalls[0]).toEqual([0, 0, CODE128_CANVAS_WIDTH, 64])
    // 查询锚点为实例唯一 canvasId
    expect((query as unknown as { select: ReturnType<typeof vi.fn> }).select).toHaveBeenCalledWith(
      `#${(inst as unknown as { canvasId: string }).canvasId}`,
    )
  })

  it('ready 时 canvas 节点获取失败：告警且不抛错（降级口径）', () => {
    const options = createLhBarcodeOptions()
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    const query = makeCanvasQuery({ node: undefined, width: undefined })
    expect(() => mount(options, { value: 'lh-ui' }, query, true)).not.toThrow()
    expect(warn).toHaveBeenCalledWith('[lh-ui] lh-barcode canvas 节点获取失败，条形码未渲染')
    warn.mockRestore()
  })

  it('observers 联动：value 变化 → 视图状态重算 + canvas 重绘', () => {
    const options = createLhBarcodeOptions()
    const canvas = makeCanvasNode(CODE128_CANVAS_WIDTH, 64)
    const inst = mount(options, { value: 'lh-ui' }, makeCanvasQuery(canvas.fields), true)
    const draws = callsOf(canvas.ctx, 'fillRect').length
    patchProps(inst, options, { value: 'A01' })
    // 视图尺寸立即更新（新模块数 × cell）；nextTick 合流后重绘
    const result = encodeBarcode('A01')
    expect((inst.data as { canvasWidth: number }).canvasWidth).toBe(result.modules * LH_BARCODE_CELL)
    // 宽度变化 → initCanvas 重建后备存储后重绘（fillRect = 底色 + 暗模块）
    expect(callsOf(canvas.ctx, 'fillRect').length).toBe(draws + countBarcodeDarkModules(result) + 1)
  })

  it('空 value 空态：ready 后清空画布（clearRect，无 fillRect）', () => {
    const options = createLhBarcodeOptions()
    const canvas = makeCanvasNode(0, 64)
    mount(options, {}, makeCanvasQuery(canvas.fields), true)
    expect(canvas.ctx.clearRect).toHaveBeenCalledWith(0, 0, 0, 64)
    expect(canvas.ctx.fillRect).not.toHaveBeenCalled()
  })

  it('编码失败降级：CODE128 超 ASCII → try/catch 守卫清空画布并告警（不抛错）', () => {
    const options = createLhBarcodeOptions()
    const canvas = makeCanvasNode(0, 64)
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    expect(() => mount(options, { value: '中文内容' }, makeCanvasQuery(canvas.fields), true)).not.toThrow()
    expect(canvas.ctx.clearRect).toHaveBeenCalledWith(0, 0, 0, 64)
    expect(canvas.ctx.fillRect).not.toHaveBeenCalled()
    expect(warn).toHaveBeenCalledTimes(1)
    expect((warn.mock.calls[0]?.[0] as string).startsWith('[lh-ui] lh-barcode 编码失败')).toBe(true)
    warn.mockRestore()
  })

  it('EAN13 校验位不匹配：编码失败降级清空画布（不抛错）', () => {
    const options = createLhBarcodeOptions()
    const canvas = makeCanvasNode(0, 64)
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    // 13 位但校验位错误（share normalizeEan13Input 抛 RangeError）
    expect(() =>
      mount(
        options,
        { value: '6901234567893', type: 'EAN13' },
        makeCanvasQuery(canvas.fields),
        true,
      ),
    ).not.toThrow()
    expect(canvas.ctx.clearRect).toHaveBeenCalledWith(0, 0, 0, 64)
    expect(canvas.ctx.fillRect).not.toHaveBeenCalled()
    warn.mockRestore()
  })

  it('color / bg-color 传参：fillStyle 赋值历史为先底色后条色', () => {
    const options = createLhBarcodeOptions()
    const canvas = makeCanvasNode(CODE128_CANVAS_WIDTH, 64)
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

  it('show-text：attached 产出可读文字（EAN13 为补全校验位的 13 位数字）', () => {
    const options = createLhBarcodeOptions()
    const inst = mount(options, {
      value: '690123456789',
      type: 'EAN13',
      'show-text': true,
    })
    expect((inst.data as { barcodeText: string }).barcodeText).toBe('6901234567892')
    // 缺省 show-text=false：不渲染
    const inst2 = mount(options, { value: 'lh-ui' })
    expect((inst2.data as { barcodeText: string }).barcodeText).toBe('')
  })

  it('无事件产出（组件不抛 barcode 事件）', () => {
    const options = createLhBarcodeOptions()
    const inst = mount(options, { value: 'lh-ui' })
    expect(inst.events).toEqual([])
  })
})
