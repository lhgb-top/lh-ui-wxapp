/**
 * lh-notice-bar 单测：端侧 logic 胶水 + Component 调度模拟（setData 驱动滚动）
 *
 * - logic 层：视图状态映射（类名 / 行序列 / 单行判定 / aria）、滚动几何
 *   换算（起止偏移与单轮时长，share noticeRollDurationMs 距离公式同源）、
 *   循环文本构造（share noticeLoopText 真源）
 * - Component 层：properties 默认值、attached 首屏视图数据、ready 度量
 *   （SelectorQuery mock）→ 循环副本渲染 → 首播延迟 → 节拍推进偏移、
 *   终点回起点循环、mode=none / 多行不滚、closeable 关闭抛 close、
 *   replay 重播、observers 联动重启
 *
 * MP 端滚动为 setData 驱动（tick 推进 speed × TICK / 1000 px），测试用
 * vi 假时钟推进节拍；share core/notice-bar 的几何真源由 share 仓单测覆盖。
 */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import {
  buildNoticeBarDurationMs,
  buildNoticeBarLoopText,
  buildNoticeBarScrollGeometry,
  createLhNoticeBarViewState,
} from '../../src/components/lh-notice-bar/logic'
import { createLhNoticeBarOptions } from '../../src/components/lh-notice-bar/lh-notice-bar'
import { LH_NOTICE_BAR_DEFAULTS, LH_NOTICE_BAR_TICK_MS } from '../../src/components/lh-notice-bar/types'
import type { WxComponentOptions, WxComponentInstance } from '../../src/types/wx'
import type { LhNoticeBarProps } from '../../src/components/lh-notice-bar/types'

const base: LhNoticeBarProps = { ...LH_NOTICE_BAR_DEFAULTS, speed: null, delay: null }

const LONG_TEXT = '这是一条需要滚动才能完整展示的公告文案内容'

/** 模拟组件实例（behavior 对齐 runtime-smoke 的 FakeInstance + 度量查询） */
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

/** 度量查询 mock：viewport 固定宽，content 按调用次数返回单副本 / 循环副本宽 */
function makeMeasureQuery(
  containerWidth: number,
  contentWidth: number,
  loopWidth: number,
): WxSelectorQuery {
  const widths: Record<string, number> = {}
  const self = {
    select(_selector: string) {
      return {
        boundingClientRect(cb?: (rect: WxRect | null) => void) {
          const selector = _selector
          const call = (widths[selector] ?? 0) + 1
          widths[selector] = call
          const width =
            selector === '.lh-notice-bar__viewport'
              ? containerWidth
              : call === 1
                ? contentWidth
                : loopWidth
          cb?.({ width, height: 20, top: 0, left: 0, right: width, bottom: 20 })
          return self
        },
      }
    },
    exec() {
      return self
    },
  }
  return self as unknown as WxSelectorQuery
}

/** wx 全局 stub（nextTick 同步执行；createSelectorQuery 仅为度量守卫存在） */
function makeWxStub() {
  return {
    nextTick: (cb: () => void) => cb(),
    createSelectorQuery: () => null,
    getWindowInfo: () => ({ windowWidth: 375, windowHeight: 667, pixelRatio: 2 }),
    getSystemInfoSync: () => ({ windowWidth: 375, windowHeight: 667, pixelRatio: 2 }),
  }
}

/** 从 contentStyle 提取偏移量（浮点节拍累进，断言走 toBeCloseTo） */
function offsetOf(data: Record<string, unknown>): number {
  const style = data.contentStyle as string
  return Number(/translateX\((-?[\d.]+)px\)/.exec(style)?.[1] ?? NaN)
}

describe('lh-notice-bar logic（视图状态映射）', () => {
  beforeEach(() => {
    vi.stubGlobal('wx', makeWxStub())
  })

  it('默认值与 LH_NOTICE_BAR_DEFAULTS 一致（对齐 share 契约）', () => {
    expect(LH_NOTICE_BAR_DEFAULTS).toMatchObject({
      text: '',
      mode: 'roll',
      speed: 60,
      delay: 1000,
      closeable: false,
      leftIcon: '',
    })
    expect(LH_NOTICE_BAR_TICK_MS).toBe(30)
  })

  it('默认视图状态：--rollable 修饰类 / 空文案无行 / aria 兜底', () => {
    const view = createLhNoticeBarViewState({ ...base })
    expect(view.classes).toEqual(['lh-notice-bar', 'lh-notice-bar--rollable'])
    expect(view.lines).toEqual([])
    expect(view.single).toBe(false)
    expect(view.ariaLabel).toBe('lh-notice-bar')
  })

  it('多行拆分：`\\n` 分隔去空行保序（share splitNoticeLines 真源）', () => {
    const view = createLhNoticeBarViewState({ ...base, text: '第一行\n\n第二行\n第三行' })
    expect(view.lines).toEqual(['第一行', '第二行', '第三行'])
    expect(view.single).toBe(false)
    expect(createLhNoticeBarViewState({ ...base, text: '单行' }).single).toBe(true)
  })

  it('closeable=true → --closeable 修饰类；mode=none 无 --rollable', () => {
    expect(
      createLhNoticeBarViewState({ ...base, closeable: true }).classes,
    ).toEqual(['lh-notice-bar', 'lh-notice-bar--rollable', 'lh-notice-bar--closeable'])
    expect(createLhNoticeBarViewState({ ...base, mode: 'none' }).classes).toEqual([
      'lh-notice-bar',
    ])
  })

  it('aria：文案本身即读屏内容', () => {
    expect(createLhNoticeBarViewState({ ...base, text: '公告内容' }).ariaLabel).toBe('公告内容')
  })
})

describe('lh-notice-bar logic（滚动几何换算）', () => {
  beforeEach(() => {
    vi.stubGlobal('wx', makeWxStub())
  })

  it('mode=none 不滚（几何 rolling=false）', () => {
    const geo = buildNoticeBarScrollGeometry({
      mode: 'none',
      contentWidth: 500,
      containerWidth: 300,
    })
    expect(geo.rolling).toBe(false)
    expect(geo.durationMs).toBe(0)
  })

  it('内容未溢出不滚 / 溢出滚动（share shouldRollNotice 语义）', () => {
    expect(
      buildNoticeBarScrollGeometry({ mode: 'roll', contentWidth: 200, containerWidth: 300 })
        .rolling,
    ).toBe(false)
    expect(
      buildNoticeBarScrollGeometry({ mode: 'roll', contentWidth: 500, containerWidth: 300 })
        .rolling,
    ).toBe(true)
  })

  it('起止偏移：起 = 容器宽（右沿进），止 = -循环总宽（左沿出）', () => {
    const geo = buildNoticeBarScrollGeometry({
      mode: 'roll',
      contentWidth: 500,
      containerWidth: 300,
      loopWidth: 1002,
    })
    expect(geo.startOffset).toBe(300)
    expect(geo.endOffset).toBe(-1002)
    // 循环总宽未知时按 2 × 单副本回退
    const fallback = buildNoticeBarScrollGeometry({
      mode: 'roll',
      contentWidth: 500,
      containerWidth: 300,
    })
    expect(fallback.endOffset).toBe(-1000)
  })

  it('单轮时长：距离 / 速率（share noticeRollDurationMs 同源公式）', () => {
    const geo = buildNoticeBarScrollGeometry({
      mode: 'roll',
      contentWidth: 500,
      containerWidth: 300,
      loopWidth: 1002,
    })
    // 距离 = 循环总宽 + 容器宽 = 1302，速率 60px/s → 21.7s → 向上取整 21700ms
    expect(geo.durationMs).toBe(21700)
    expect(buildNoticeBarDurationMs(1002, 300)).toBe(21700)
    // speed<=0 回退默认速率
    expect(buildNoticeBarDurationMs(60, 0, 0)).toBe(1000)
  })

  it('容器宽未知（度量前降级）：按溢出处理仍可滚，起点退化为 0', () => {
    const geo = buildNoticeBarScrollGeometry({
      mode: 'roll',
      contentWidth: 500,
      containerWidth: 0,
      loopWidth: 1000,
    })
    expect(geo.rolling).toBe(true)
    expect(geo.startOffset).toBe(0)
  })

  it('循环文本：share noticeLoopText 至少两份副本（副本间以 \\u00A0 连接）', () => {
    const loop = buildNoticeBarLoopText(LONG_TEXT, 500, 300)
    expect(loop).toBe(`${LONG_TEXT}\u00A0\u00A0${LONG_TEXT}`)
    // 内容未溢出时原样返回
    expect(buildNoticeBarLoopText('短文案', 100, 300)).toBe('短文案')
    expect(buildNoticeBarLoopText('', 500, 300)).toBe('')
  })
})

describe('lh-notice-bar Component 调度模拟（setData 驱动滚动）', () => {
  beforeEach(() => {
    vi.useFakeTimers()
    vi.stubGlobal('wx', makeWxStub())
  })

  afterEach(() => {
    vi.useRealTimers()
    vi.unstubAllGlobals()
  })

  it('properties 默认值与契约一致', () => {
    const props = createLhNoticeBarOptions().properties as Record<string, { value?: unknown }>
    expect(props.text?.value).toBe('')
    expect(props.mode?.value).toBe('roll')
    expect(props.speed?.value).toBe(60)
    expect(props.delay?.value).toBe(1000)
    expect(props.closeable?.value).toBe(false)
    expect(props['left-icon']?.value).toBe('')
  })

  it('attached 产出首屏视图数据（类名 / 行序列 / 单行判定）', () => {
    const options = createLhNoticeBarOptions()
    const inst = mount(options, { text: LONG_TEXT })
    const data = inst.data as Record<string, unknown>
    expect(data.classes).toEqual(['lh-notice-bar', 'lh-notice-bar--rollable'])
    expect(data.lines).toEqual([LONG_TEXT])
    expect(data.single).toBe(true)
    expect(data.closed).toBe(false)
  })

  it('ready 度量 → 循环副本渲染 → 首播延迟后节拍推进偏移（contentStyle 更新）', async () => {
    const options = createLhNoticeBarOptions()
    const query = makeMeasureQuery(300, 500, 1002)
    const inst = mount(options, { text: LONG_TEXT }, query, true)
    // attached 时 startScroll 未触发（ready 驱动）；直接等待异步 startScroll 完成
    await (inst as unknown as { startScroll: () => Promise<void> }).startScroll()
    const data = inst.data as Record<string, unknown>
    expect(data.rolling).toBe(true)
    expect(data.loopText).toBe(`${LONG_TEXT}\u00A0\u00A0${LONG_TEXT}`)
    // 起点偏移 = 容器宽 300（右沿进场）
    expect(data.contentStyle).toBe('transform: translateX(300px);')
    // 首播延迟 1000ms 后第一个节拍：偏移推进 speed(60) × 30/1000 = 1.8px
    vi.advanceTimersByTime(1000)
    expect(offsetOf(inst.data)).toBeCloseTo(298.2, 5)
    // 再推进 3 个节拍
    vi.advanceTimersByTime(90)
    expect(offsetOf(inst.data)).toBeCloseTo(292.8, 5)
  })

  it('终点回起点循环：推进足够长时间后偏移回到 [终点, 起点] 区间内', async () => {
    const options = createLhNoticeBarOptions()
    const query = makeMeasureQuery(300, 500, 1002)
    const inst = mount(options, { text: LONG_TEXT }, query, true)
    await (inst as unknown as { startScroll: () => Promise<void> }).startScroll()
    // 旅行距离 1302px，60px/s → 约 21.7s 一轮；推进 60s 覆盖约 2.7 轮
    vi.advanceTimersByTime(60000)
    const style = (inst.data as { contentStyle: string }).contentStyle
    const offset = Number(/translateX\((-?[\d.]+)px\)/.exec(style)?.[1])
    expect(offset).toBeGreaterThanOrEqual(-1002)
    expect(offset).toBeLessThanOrEqual(300)
    // 仍在滚动（定时器存活，下个节拍继续推进）
    expect((inst as unknown as { tickTimer: unknown }).tickTimer).not.toBeNull()
  })

  it('mode=none：不滚（无循环副本、无偏移样式）', async () => {
    const options = createLhNoticeBarOptions()
    const query = makeMeasureQuery(300, 500, 1002)
    const inst = mount(options, { text: LONG_TEXT, mode: 'none' }, query, true)
    await (inst as unknown as { startScroll: () => Promise<void> }).startScroll()
    const data = inst.data as Record<string, unknown>
    expect(data.rolling).toBe(false)
    expect(data.loopText).toBe('')
    expect(data.contentStyle).toBe('')
  })

  it('内容未溢出：不滚（静态展示原文）', async () => {
    const options = createLhNoticeBarOptions()
    const query = makeMeasureQuery(300, 200, 400)
    const inst = mount(options, { text: '短文案' }, query, true)
    // ready 已驱动一次 startScroll（度量单副本 200 < 容器 300 不滚），flush 微任务即可
    await vi.advanceTimersByTimeAsync(0)
    expect((inst.data as { rolling: boolean }).rolling).toBe(false)
    expect((inst.data as { loopText: string }).loopText).toBe('')
  })

  it('多行文案：静态堆叠不滚（端内登记口径）', async () => {
    const options = createLhNoticeBarOptions()
    const query = makeMeasureQuery(300, 500, 1002)
    const inst = mount(options, { text: '第一行\n第二行' }, query, true)
    await (inst as unknown as { startScroll: () => Promise<void> }).startScroll()
    expect((inst.data as { rolling: boolean }).rolling).toBe(false)
    expect((inst.data as { single: boolean }).single).toBe(false)
  })

  it('closeable 关闭：抛 close 事件 + 内部隐藏 + 停表清理', async () => {
    const options = createLhNoticeBarOptions()
    const query = makeMeasureQuery(300, 500, 1002)
    const inst = mount(options, { text: LONG_TEXT, closeable: true }, query, true)
    await (inst as unknown as { startScroll: () => Promise<void> }).startScroll()
    vi.advanceTimersByTime(2000)
    ;(inst as unknown as { onClose: () => void }).onClose()
    const data = inst.data as Record<string, unknown>
    expect(data.closed).toBe(true)
    expect(data.rolling).toBe(false)
    expect(inst.events).toEqual([{ name: 'close', detail: {} }])
    // 停表：推进时间不再产出新 contentStyle
    const style = (inst.data as { contentStyle: string }).contentStyle
    vi.advanceTimersByTime(3000)
    expect((inst.data as { contentStyle: string }).contentStyle).toBe(style)
  })

  it('replay 重播：抛 replay 事件 + 重新度量启动滚动', async () => {
    const options = createLhNoticeBarOptions()
    const query = makeMeasureQuery(300, 500, 1002)
    const inst = mount(options, { text: LONG_TEXT }, query, true)
    await (inst as unknown as { startScroll: () => Promise<void> }).startScroll()
    vi.advanceTimersByTime(2000)
    ;(inst as unknown as { replay: () => void }).replay()
    expect(inst.events).toEqual([{ name: 'replay', detail: {} }])
    // 重播后回到起点（右沿进场）并恢复滚动（flush 度量微任务）
    await vi.advanceTimersByTimeAsync(0)
    expect((inst.data as { contentStyle: string }).contentStyle).toBe(
      'transform: translateX(300px);',
    )
    await vi.advanceTimersByTimeAsync(1060)
    expect((inst.data as { contentStyle: string }).contentStyle).not.toBe(
      'transform: translateX(300px);',
    )
  })

  it('observers 联动：text 变化 → 视图状态重算 + 滚动重启（先停表）', async () => {
    const options = createLhNoticeBarOptions()
    const query = makeMeasureQuery(300, 500, 1002)
    const inst = mount(options, { text: LONG_TEXT }, query, true)
    await (inst as unknown as { startScroll: () => Promise<void> }).startScroll()
    vi.advanceTimersByTime(2000)
    const styleBefore = (inst.data as { contentStyle: string }).contentStyle
    patchProps(inst, options, { text: '另一条需要滚动的长公告文案内容' })
    // 观察者联动 startScroll（异步度量），flush 微任务后回到起点
    await vi.advanceTimersByTimeAsync(0)
    expect((inst.data as { lines: string[] }).lines).toEqual(['另一条需要滚动的长公告文案内容'])
    expect((inst.data as { contentStyle: string }).contentStyle).toBe(
      'transform: translateX(300px);',
    )
    expect((inst.data as { contentStyle: string }).contentStyle).not.toBe(styleBefore)
  })

  it('空文案：无行不滚（空态）', async () => {
    const options = createLhNoticeBarOptions()
    const query = makeMeasureQuery(300, 0, 0)
    const inst = mount(options, {}, query, true)
    await (inst as unknown as { startScroll: () => Promise<void> }).startScroll()
    expect((inst.data as { rolling: boolean }).rolling).toBe(false)
    expect((inst.data as { ariaLabel: string }).ariaLabel).toBe('lh-notice-bar')
  })
})
