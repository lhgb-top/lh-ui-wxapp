/**
 * lh-signature 单测：端侧 logic 胶水 + Component 调度模拟（canvas mock）
 *
 * - logic 层：视图状态映射（类名 / 画布高度 / 空态 / aria）、buildDrawParams
 *   归一（回退色板 / 非法值）、快照条目（pushEntryStroke / undoEntryStroke，
 *   含 eraser 标记）、触点归一（toSignatureCanvasPoint）、快照重绘
 *   （底色铺面 / 辅助线 / 逐笔回放 / 橡皮擦合成）、增量绘制
 *   （drawSignatureSegment）
 * - Component 层：properties 默认值、attached 首屏视图数据、ready 经
 *   SelectorQuery `.node()` 取 canvas 上下文（对齐 lh-qrcode 测试口径 mock）
 *   后首绘、touch 绘制序列（start / signing / end 事件 + point 坐标换算）、
 *   undo 快照回放、clear 清空、isEmpty 空态、disabled / guideline /
 *   background-color / eraser 联动、toDataURL 导出（wx.canvasToTempFilePath
 *   mock → 'export' 事件）
 *
 * share core/signature 的平滑算法正确性由 share 仓单测覆盖，此处只测
 * 端侧包装与调度消费（quadraticCurveTo / stroke 调用计数 ≈ 段数，
 * 笔迹曲线不经由端侧重算）。
 */
import { beforeEach, describe, expect, it, vi } from 'vitest'
import {
  buildDrawParams,
  createLhSignatureViewState,
  drawSignatureSegment,
  pushEntryStroke,
  redrawSignature,
  toSignatureCanvasPoint,
  undoEntryStroke,
} from '../../src/components/lh-signature/logic'
import { createLhSignatureOptions } from '../../src/components/lh-signature/lh-signature'
import {
  LH_SIGNATURE_DEFAULTS,
  LH_SIGNATURE_FALLBACK_COLORS,
  type LhSignatureEntrySnapshot,
} from '../../src/components/lh-signature/types'
import type { WxComponentOptions, WxComponentInstance } from '../../src/types/wx'
import type { LhSignatureProps } from '../../src/components/lh-signature/types'

const base: LhSignatureProps = { ...LH_SIGNATURE_DEFAULTS }

/** 模拟组件实例（行为对齐 runtime-smoke 的 FakeInstance + canvas 查询） */
interface FakeInstance extends WxComponentInstance {
  events: Array<{ name: string; detail?: Record<string, unknown> }>
  query: WxSelectorQuery | null
  // 组件方法（mount 时以实例为 this 绑定；类型声明供 spec 直接调用）
  onTouchStart(event: { touches?: Array<{ clientX?: number; clientY?: number }> }): void
  onTouchMove(event: { touches?: Array<{ clientX?: number; clientY?: number }> }): void
  onTouchEnd(event?: unknown): void
  toDataURL(type?: string, quality?: number): void
  clear(): void
  undo(): void
  isEmpty(): boolean
}

/** 挂载组件：properties 默认值注入 → 方法绑定 → attached（→ ready 可选） */
function mount(
  options: WxComponentOptions,
  initialProps?: Record<string, unknown>,
  query: WxSelectorQuery | null = null,
  withReady = false,
): FakeInstance {
  // 方法字段经 Object.assign 注入（字面量不携带，先断言 FakeInstance）
  const inst = {
    data: { ...(options.data ?? {}) },
    properties: {} as Record<string, unknown>,
    events: [] as FakeInstance['events'],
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
  } as unknown as FakeInstance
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

/** mock canvas 2d 上下文：记录调用与属性赋值（save/restore 按栈语义回放状态） */
function makeMockCtx() {
  const stack: Array<Record<string, unknown>> = []
  /** 每笔 stroke 调用时的合成模式 / 描边色快照（橡皮擦合成断言用） */
  const strokeLog: Array<{ composite: string; style: unknown; lineWidth: unknown }> = []
  const ctx: Record<string, unknown> = {
    fillStyle: '',
    strokeStyle: '',
    lineWidth: 0,
    lineCap: '',
    lineJoin: '',
    globalCompositeOperation: 'source-over',
    save: vi.fn(() => stack.push({ fillStyle: ctx.fillStyle, strokeStyle: ctx.strokeStyle, lineWidth: ctx.lineWidth, globalCompositeOperation: ctx.globalCompositeOperation })),
    restore: vi.fn(() => {
      const top = stack.pop()
      if (top) {
        ctx.fillStyle = top.fillStyle
        ctx.strokeStyle = top.strokeStyle
        ctx.lineWidth = top.lineWidth
        ctx.globalCompositeOperation = top.globalCompositeOperation
      }
    }),
    stroke: vi.fn(() =>
      strokeLog.push({
        composite: ctx.globalCompositeOperation as string,
        style: ctx.strokeStyle,
        lineWidth: ctx.lineWidth,
      }),
    ),
  }
  for (const name of ['fillRect', 'clearRect', 'scale', 'beginPath', 'moveTo', 'lineTo', 'quadraticCurveTo', 'setLineDash']) {
    ctx[name] = vi.fn()
  }
  return { ctx, strokeLog }
}

/** mock canvas 节点（经 fields({ node, size, rect }) 回传） */
function makeCanvasNode(cssWidth = 342, cssHeight = 200, left = 0, top = 88) {
  const { ctx, strokeLog } = makeMockCtx()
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
    strokeLog,
    fields: { node, width: cssWidth, height: cssHeight, left, top },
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

/** wx 全局 stub（nextTick 同步执行，dpr=2 验证后备存储缩放，导出回调可注入） */
function makeWxStub(exportResult: { tempFilePath: string } | { errMsg: string } | null = null) {
  return {
    getWindowInfo: () => ({ windowWidth: 375, windowHeight: 667, pixelRatio: 2 }),
    getSystemInfoSync: () => ({ windowWidth: 375, windowHeight: 667, pixelRatio: 2 }),
    nextTick: (cb: () => void) => cb(),
    canvasToTempFilePath: vi.fn(
      (options: {
        success?: (result: { tempFilePath: string }) => void
        fail?: (result: { errMsg?: string }) => void
      }) => {
        if (exportResult && 'errMsg' in exportResult) {
          options.fail?.(exportResult)
        } else if (exportResult) {
          options.success?.(exportResult)
        }
      },
    ),
  }
}

/** 取 ctx 上某个被记录方法的调用次数 */
function callCount(ctx: Record<string, unknown>, name: string): number {
  return (ctx[name] as ReturnType<typeof vi.fn>).mock.calls.length
}

/** 取 ctx 上某个被记录方法的调用参数 */
function callsOf(ctx: Record<string, unknown>, name: string): unknown[][] {
  return (ctx[name] as ReturnType<typeof vi.fn>).mock.calls as unknown[][]
}

describe('lh-signature logic（视图状态映射）', () => {
  beforeEach(() => {
    vi.stubGlobal('wx', makeWxStub())
  })

  it('默认值与 LH_SIGNATURE_DEFAULTS 一致（对齐 share 契约）', () => {
    expect(LH_SIGNATURE_DEFAULTS).toMatchObject({
      lineWidth: 3,
      height: 200,
      guideline: false,
      disabled: false,
      eraser: false,
    })
  })

  it('默认视图状态：根类名 / 画布高度 / 空态占位 / aria', () => {
    const view = createLhSignatureViewState(base, { strokes: [] })
    expect(view.classes).toEqual(['lh-signature'])
    expect(view.canvasHeight).toBe(200)
    expect(view.empty).toBe(true)
    expect(view.ariaLabel).toBe('签名')
  })

  it('类名修饰：disabled / eraser 落到根类名', () => {
    expect(
      createLhSignatureViewState({ ...base, disabled: true }, { strokes: [] }).classes,
    ).toContain('lh-signature--disabled')
    expect(
      createLhSignatureViewState({ ...base, eraser: true }, { strokes: [] }).classes,
    ).toContain('lh-signature--eraser')
  })

  it('空态：快照有笔画或绘制中时不展示占位', () => {
    const snapshot: LhSignatureEntrySnapshot = { strokes: [{ points: [{ x: 1, y: 1 }] }] }
    expect(createLhSignatureViewState(base, snapshot).empty).toBe(false)
    expect(createLhSignatureViewState(base, { strokes: [] }, true).empty).toBe(false)
  })

  it('高度透传：height 归一到画布高度（非法值回退 200）', () => {
    expect(createLhSignatureViewState({ ...base, height: 120 }, { strokes: [] }).canvasHeight).toBe(
      120,
    )
    expect(createLhSignatureViewState({ ...base, height: NaN }, { strokes: [] }).canvasHeight).toBe(
      200,
    )
  })
})

describe('lh-signature logic（绘制参数归一）', () => {
  beforeEach(() => {
    vi.stubGlobal('wx', makeWxStub())
  })

  it('buildDrawParams：缺省归一（线宽 3 / 回退色板）', () => {
    const params = buildDrawParams({})
    expect(params).toMatchObject({
      lineWidth: 3,
      color: LH_SIGNATURE_FALLBACK_COLORS.pen,
      backgroundColor: LH_SIGNATURE_FALLBACK_COLORS.bg,
      guideline: false,
      disabled: false,
      eraser: false,
      height: 200,
    })
  })

  it('buildDrawParams：自定义笔色 / 线宽 / 背景色 / 辅助线透传', () => {
    const params = buildDrawParams({
      penColor: '#B87800',
      lineWidth: 5,
      backgroundColor: '#F5F0E8',
      guideline: true,
      height: 300,
    })
    expect(params).toMatchObject({
      color: '#B87800',
      lineWidth: 5,
      backgroundColor: '#F5F0E8',
      guideline: true,
      height: 300,
    })
  })

  it('buildDrawParams：非法线宽回退 3', () => {
    expect(buildDrawParams({ lineWidth: null }).lineWidth).toBe(3)
    expect(buildDrawParams({ lineWidth: Number.NaN }).lineWidth).toBe(3)
  })

  it('toSignatureCanvasPoint：视口坐标 → 画布坐标（减布局偏移）', () => {
    const point = toSignatureCanvasPoint(110, 140, 8, 88)
    expect(point.x).toBe(102)
    expect(point.y).toBe(52)
  })
})

describe('lh-signature logic（快照条目）', () => {
  beforeEach(() => {
    vi.stubGlobal('wx', makeWxStub())
  })

  it('pushEntryStroke / undoEntryStroke：笔画进出栈（不可变）', () => {
    const empty: LhSignatureEntrySnapshot = { strokes: [] }
    const one = pushEntryStroke(empty, { points: [{ x: 0, y: 0 }] })
    const two = pushEntryStroke(one, { points: [{ x: 1, y: 1 }] })
    expect(one.strokes).toHaveLength(1)
    expect(two.strokes).toHaveLength(2)
    expect(one.strokes).toHaveLength(1)
    expect(undoEntryStroke(two).strokes).toHaveLength(1)
    expect(undoEntryStroke(empty).strokes).toHaveLength(0)
  })

  it('eraser 标记随条目保留（undo 出栈不丢失）', () => {
    const snapshot = pushEntryStroke(
      pushEntryStroke({ strokes: [] }, { points: [{ x: 0, y: 0 }] }),
      { points: [{ x: 1, y: 1 }], eraser: true },
    )
    expect(snapshot.strokes[1]?.eraser).toBe(true)
    const undone = undoEntryStroke(snapshot)
    expect(undone.strokes).toHaveLength(1)
    expect(undone.strokes[0]?.eraser).toBeUndefined()
  })
})

describe('lh-signature logic（canvas 绘制调度）', () => {
  beforeEach(() => {
    vi.stubGlobal('wx', makeWxStub())
  })

  it('快照重绘：清空 + 底色铺面 + 逐笔回放（stroke 调用 = 笔画数）', () => {
    const { ctx, strokeLog } = makeMockCtx()
    const params = buildDrawParams({ ...base, backgroundColor: '#F5F0E8' })
    const snapshot = pushEntryStroke(
      pushEntryStroke({ strokes: [] }, { points: [{ x: 0, y: 0 }, { x: 10, y: 5 }] }),
      { points: [{ x: 20, y: 0 }, { x: 30, y: 5 }, { x: 40, y: 10 }] },
    )
    redrawSignature(ctx as unknown as WxCanvasContext2D, 300, 200, snapshot, params)
    expect(ctx.clearRect).toHaveBeenCalledWith(0, 0, 300, 200)
    expect(ctx.fillRect).toHaveBeenCalledWith(0, 0, 300, 200)
    expect(ctx.fillStyle).toBe('#F5F0E8')
    // 每笔一次 stroke（share drawStroke 内 save/beginPath/stroke），普通笔画
    // source-over 合成 + 笔色
    expect(strokeLog).toHaveLength(2)
    expect(strokeLog.every((s) => s.composite === 'source-over')).toBe(true)
    expect(strokeLog[1]?.style).toBe(LH_SIGNATURE_FALLBACK_COLORS.pen)
    // 3 点笔迹：首点 moveTo + 1 段 quadraticCurveTo + 末点 lineTo
    expect(callCount(ctx, 'quadraticCurveTo')).toBe(1)
    expect(callCount(ctx, 'lineTo')).toBeGreaterThanOrEqual(1)
    expect(strokeLog[0]?.lineWidth).toBe(3)
  })

  it('guideline：虚线辅助线（setLineDash [6,6]，y = 高度 2/3）', () => {
    const { ctx, strokeLog } = makeMockCtx()
    const params = buildDrawParams({ ...base, guideline: true })
    redrawSignature(ctx as unknown as WxCanvasContext2D, 300, 200, { strokes: [] }, params)
    expect(ctx.setLineDash).toHaveBeenCalledWith([6, 6])
    // 辅助线在 y = 200 * 0.66 = 132（moveTo(0,132) → lineTo(300,132)），
    // stroke 时描边色为辅助线色（save/restore 内）
    expect(strokeLog).toHaveLength(1)
    expect(strokeLog[0]?.style).toBe(LH_SIGNATURE_FALLBACK_COLORS.guideline)
    const moves = callsOf(ctx, 'moveTo')
    expect(moves.some((m) => m[1] === 132)).toBe(true)
  })

  it('橡皮擦笔画：重绘时切 destination-out 合成后恢复', () => {
    const { ctx, strokeLog } = makeMockCtx()
    const params = buildDrawParams({ ...base })
    const snapshot: LhSignatureEntrySnapshot = {
      strokes: [
        { points: [{ x: 0, y: 0 }, { x: 10, y: 5 }] },
        { points: [{ x: 5, y: 5 }, { x: 15, y: 5 }], eraser: true },
      ],
    }
    redrawSignature(ctx as unknown as WxCanvasContext2D, 300, 200, snapshot, params)
    // 普通笔画 source-over，橡皮擦笔画 destination-out，合成状态配对恢复
    expect(strokeLog).toHaveLength(2)
    expect(strokeLog[0]?.composite).toBe('source-over')
    expect(strokeLog[1]?.composite).toBe('destination-out')
    expect(callCount(ctx, 'save')).toBe(callCount(ctx, 'restore'))
    expect(ctx.globalCompositeOperation).toBe('source-over')
  })

  it('drawSignatureSegment：增量绘制一段贝塞尔（普通笔色 / 橡皮擦合成）', () => {
    const { ctx, strokeLog } = makeMockCtx()
    drawSignatureSegment(
      ctx as unknown as WxCanvasContext2D,
      buildDrawParams(base),
      { x: 0, y: 0 },
      { x: 6, y: 4 },
    )
    expect(callCount(ctx, 'quadraticCurveTo')).toBe(1)
    // save/restore 内描边色与合成模式（stroke 时快照断言）
    expect(strokeLog).toHaveLength(1)
    expect(strokeLog[0]?.style).toBe(LH_SIGNATURE_FALLBACK_COLORS.pen)
    expect(strokeLog[0]?.composite).toBe('source-over')

    const eraser = makeMockCtx()
    drawSignatureSegment(
      eraser.ctx as unknown as WxCanvasContext2D,
      buildDrawParams({ ...base, eraser: true }),
      { x: 0, y: 0 },
      { x: 6, y: 4 },
    )
    expect(eraser.ctx.globalCompositeOperation).toBe('source-over')
    // 外层合成开关 save/restore 与 share 内层 save/restore 成对（栈平衡）
    expect(callCount(eraser.ctx, 'save')).toBe(callCount(eraser.ctx, 'restore'))
  })
})

describe('lh-signature Component 调度模拟', () => {
  beforeEach(() => {
    vi.stubGlobal('wx', makeWxStub())
  })

  it('properties 默认值与契约一致', () => {
    const props = createLhSignatureOptions().properties as Record<string, { value?: unknown }>
    expect(props['pen-color']?.value).toBe('')
    expect(props['line-width']?.value).toBe(3)
    expect(props['background-color']?.value).toBe('')
    expect(props.disabled?.value).toBe(false)
    expect(props.guideline?.value).toBe(false)
    expect(props.height?.value).toBe(200)
    expect(props.eraser?.value).toBe(false)
  })

  it('attached 产出首屏视图数据（类名 / 画布高度 / 空态 / aria，canvas 待 ready）', () => {
    const options = createLhSignatureOptions()
    const inst = mount(options)
    const data = inst.data as Record<string, unknown>
    expect(data.classes).toEqual(['lh-signature'])
    expect(data.canvasHeight).toBe(200)
    expect(data.empty).toBe(true)
    expect(data.ariaLabel).toBe('签名')
    expect((inst as unknown as { ctx: unknown }).ctx).toBeNull()
  })

  it('ready → SelectorQuery 取 canvas 节点 + dpr 后备存储 + 空态首绘', () => {
    const options = createLhSignatureOptions()
    const canvas = makeCanvasNode(342, 200)
    const query = makeCanvasQuery(canvas.fields)
    const inst = mount(options, {}, query, true)
    // dpr=2：后备存储 = CSS 尺寸 × dpr
    expect(canvas.node.width).toBe(684)
    expect(canvas.node.height).toBe(400)
    expect(callsOf(canvas.ctx, 'scale')[0]).toEqual([2, 2])
    // 空态首绘：清空整个画布（无笔画 → 无 stroke）
    expect(canvas.ctx.clearRect).toHaveBeenCalledWith(0, 0, 342, 200)
    expect(callCount(canvas.ctx, 'stroke')).toBe(0)
    expect((query as unknown as { select: ReturnType<typeof vi.fn> }).select).toHaveBeenCalledWith(
      `#${(inst as unknown as { canvasId: string }).canvasId}`,
    )
  })

  it('ready 时 canvas 节点获取失败：告警且不抛错（降级口径）', () => {
    const options = createLhSignatureOptions()
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    const query = makeCanvasQuery({ node: undefined, width: undefined })
    expect(() => mount(options, {}, query, true)).not.toThrow()
    expect(warn).toHaveBeenCalledWith('[lh-ui] lh-signature canvas 节点获取失败，签名未渲染')
    warn.mockRestore()
  })

  it('touch 绘制序列：start / signing / end 事件 + point 画布坐标换算', () => {
    const options = createLhSignatureOptions()
    const canvas = makeCanvasNode(342, 200, 8, 88)
    const inst = mount(options, {}, makeCanvasQuery(canvas.fields), true)
    // 触点视口坐标 (110, 140) → 画布坐标 (102, 52)（减布局偏移 8 / 88）
    inst.onTouchStart({ touches: [{ clientX: 110, clientY: 140 }] })
    inst.onTouchMove({ touches: [{ clientX: 116, clientY: 144 }] })
    inst.onTouchMove({ touches: [{ clientX: 122, clientY: 150 }] })
    inst.onTouchEnd({})
    const names = inst.events.map((e) => e.name)
    expect(names).toEqual(['start', 'signing', 'signing', 'end'])
    expect(inst.events[0]?.detail).toEqual({ point: { x: 102, y: 52 } })
    expect(inst.events[1]?.detail).toEqual({ point: { x: 108, y: 56 } })
    // 一笔落下：快照含一条 3 点笔画，增量绘制 2 段 + 起笔 1 段
    expect((inst as unknown as { snapshot: LhSignatureEntrySnapshot }).snapshot.strokes).toHaveLength(1)
    expect(callCount(canvas.ctx, 'quadraticCurveTo')).toBe(3)
    expect((inst.data as { empty: boolean }).empty).toBe(false)
    expect(inst.isEmpty()).toBe(false)
  })

  it('undo：撤销最后一笔并整体重绘（快照出栈）', () => {
    const options = createLhSignatureOptions()
    const canvas = makeCanvasNode(342, 200)
    const inst = mount(options, {}, makeCanvasQuery(canvas.fields), true)
    // 两笔
    inst.onTouchStart({ touches: [{ clientX: 10, clientY: 10 }] })
    inst.onTouchEnd({})
    inst.onTouchStart({ touches: [{ clientX: 20, clientY: 20 }] })
    inst.onTouchEnd({})
    expect(inst.isEmpty()).toBe(false)
    inst.undo()
    const snapshot = (inst as unknown as { snapshot: LhSignatureEntrySnapshot }).snapshot
    expect(snapshot.strokes).toHaveLength(1)
    // 撤销触发整体重绘：clearRect 再次清空画布
    expect(callCount(canvas.ctx, 'clearRect')).toBeGreaterThanOrEqual(2)
    // 再撤销到空快照（1 笔非空仍可撤，重绘一次）
    inst.undo()
    expect(inst.isEmpty()).toBe(true)
    expect((inst.data as { empty: boolean }).empty).toBe(true)
    // 空快照后 undo 为 no-op（不重绘）
    const clears = callCount(canvas.ctx, 'clearRect')
    inst.undo()
    expect(callCount(canvas.ctx, 'clearRect')).toBe(clears)
  })

  it('clear：清空快照 + 重绘空态（无 stroke）', () => {
    const options = createLhSignatureOptions()
    const canvas = makeCanvasNode(342, 200)
    const inst = mount(options, {}, makeCanvasQuery(canvas.fields), true)
    inst.onTouchStart({ touches: [{ clientX: 10, clientY: 10 }] })
    inst.onTouchEnd({})
    inst.clear()
    expect(inst.isEmpty()).toBe(true)
    expect((inst.data as { empty: boolean }).empty).toBe(true)
    expect(canvas.ctx.clearRect).toHaveBeenCalledWith(0, 0, 342, 200)
  })

  it('disabled：touch 序列不绘制不抛事件', () => {
    const options = createLhSignatureOptions()
    const canvas = makeCanvasNode(342, 200)
    const inst = mount(options, { disabled: true }, makeCanvasQuery(canvas.fields), true)
    inst.onTouchStart({ touches: [{ clientX: 10, clientY: 10 }] })
    inst.onTouchMove({ touches: [{ clientX: 20, clientY: 20 }] })
    inst.onTouchEnd({})
    expect(inst.events).toEqual([])
    expect(callCount(canvas.ctx, 'stroke')).toBe(0)
    expect(inst.isEmpty()).toBe(true)
  })

  it('observers 联动：guideline 变化 → 重绘辅助线（setLineDash）', () => {
    const options = createLhSignatureOptions()
    const canvas = makeCanvasNode(342, 200)
    const inst = mount(options, {}, makeCanvasQuery(canvas.fields), true)
    expect(callCount(canvas.ctx, 'setLineDash')).toBe(0)
    patchProps(inst, options, { guideline: true })
    expect(callCount(canvas.ctx, 'setLineDash')).toBe(1)
    expect(canvas.ctx.setLineDash).toHaveBeenCalledWith([6, 6])
    expect((inst.data as { canvasHeight: number }).canvasHeight).toBe(200)
  })

  it('observers 联动：background-color 变化 → 底色铺面', () => {
    const options = createLhSignatureOptions()
    const canvas = makeCanvasNode(342, 200)
    const inst = mount(options, {}, makeCanvasQuery(canvas.fields), true)
    const fillsBefore = callCount(canvas.ctx, 'fillRect')
    patchProps(inst, options, { 'background-color': '#F5F0E8' })
    expect(callCount(canvas.ctx, 'fillRect')).toBe(fillsBefore + 1)
    expect(canvas.ctx.fillStyle).toBe('#F5F0E8')
  })

  it('observers 联动：height 变化 → 重建 canvas 后备存储后重绘', () => {
    const options = createLhSignatureOptions()
    const canvas = makeCanvasNode(342, 200)
    const query = makeCanvasQuery(canvas.fields)
    const inst = mount(options, {}, query, true)
    expect(canvas.node.height).toBe(400)
    // 模拟重新度量：height 变化后布局重排，节点高度更新为 120
    canvas.fields.height = 120
    patchProps(inst, options, { height: 120 })
    expect((inst.data as { canvasHeight: number }).canvasHeight).toBe(120)
    expect(canvas.node.height).toBe(240)
    expect((query as unknown as { select: ReturnType<typeof vi.fn> }).select).toHaveBeenCalledTimes(2)
  })

  it('eraser：笔画标记为擦除，撤销/重绘按合成模式回放', () => {
    const options = createLhSignatureOptions()
    const canvas = makeCanvasNode(342, 200)
    const inst = mount(options, { eraser: true }, makeCanvasQuery(canvas.fields), true)
    expect((inst.data as { classes: string[] }).classes).toContain('lh-signature--eraser')
    inst.onTouchStart({ touches: [{ clientX: 10, clientY: 10 }] })
    inst.onTouchMove({ touches: [{ clientX: 16, clientY: 10 }] })
    inst.onTouchEnd({})
    const snapshot = (inst as unknown as { snapshot: LhSignatureEntrySnapshot }).snapshot
    expect(snapshot.strokes[0]?.eraser).toBe(true)
    // 增量段在 destination-out 合成内绘制（save/restore 成对）
    const saves = callsOf(canvas.ctx, 'save').length
    const restores = callsOf(canvas.ctx, 'restore').length
    expect(saves).toBeGreaterThan(0)
    expect(saves).toBe(restores)
    expect(canvas.ctx.globalCompositeOperation).toBe('source-over')
  })

  it('toDataURL：wx.canvasToTempFilePath 成功 → export 事件传回 url', () => {
    vi.stubGlobal('wx', makeWxStub({ tempFilePath: 'wxfile://tmp/sign.png' }))
    const options = createLhSignatureOptions()
    const inst = mount(options, {}, makeCanvasQuery(makeCanvasNode(342, 200).fields), true)
    inst.toDataURL()
    expect((wx as unknown as { canvasToTempFilePath: ReturnType<typeof vi.fn> }).canvasToTempFilePath).toHaveBeenCalledWith(
      expect.objectContaining({ fileType: 'png', quality: 1 }),
    )
    expect(inst.events).toEqual([
      { name: 'export', detail: { url: 'wxfile://tmp/sign.png', tempFilePath: 'wxfile://tmp/sign.png' } },
    ])
    // type 映射：image/jpeg → jpg，quality 透传
    inst.toDataURL('image/jpeg', 0.8)
    expect((wx as unknown as { canvasToTempFilePath: ReturnType<typeof vi.fn> }).canvasToTempFilePath).toHaveBeenLastCalledWith(
      expect.objectContaining({ fileType: 'jpg', quality: 0.8 }),
    )
  })

  it('toDataURL：导出失败 → 告警不抛错（无 export 事件）', () => {
    vi.stubGlobal('wx', makeWxStub({ errMsg: 'canvasToTempFilePath:fail' }))
    const options = createLhSignatureOptions()
    const inst = mount(options, {}, makeCanvasQuery(makeCanvasNode(342, 200).fields), true)
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    expect(() => inst.toDataURL()).not.toThrow()
    expect(inst.events).toEqual([])
    expect(warn).toHaveBeenCalledTimes(1)
    warn.mockRestore()
  })

  it('toDataURL：画布未就绪 → 告警放弃', () => {
    const options = createLhSignatureOptions()
    const inst = mount(options)
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    expect(() => inst.toDataURL()).not.toThrow()
    expect(warn).toHaveBeenCalledWith('[lh-ui] lh-signature 画布未就绪，导出已取消')
    warn.mockRestore()
  })
})
