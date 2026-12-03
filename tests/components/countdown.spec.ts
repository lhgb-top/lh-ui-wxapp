/**
 * lh-countdown 单测：端侧 logic 胶水 + Component 调度模拟
 *
 * - logic 层：逐段渲染视图状态（segments / values / 类名 / aria 兜底）、
 *   令牌段判定、墙钟差值换算（computeRemaining）、格式化口径（DD 取整、
 *   HH 是否取模 24、S 三位补零、负值 / NaN 钳制）
 * - Component 层：properties 默认值、受控（model-value 直显）与非受控
 *   （time + autoStart 自驱动 ticker）分流、暂停 / 恢复（记住剩余）、
 *   重置、disabled 门控、millisecond 帧率、归零 finish 收口
 *
 * share core/countdown 的时钟换算真源由 share 仓单测覆盖，此处只测端侧
 * 包装与调度消费。
 */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import {
  buildCountdownViewState,
  computeRemaining,
  formatCountdown,
  isCountdownToken,
} from '../../src/components/lh-countdown/logic'
import { createLhCountdownOptions } from '../../src/components/lh-countdown/lh-countdown'
import {
  LH_COUNTDOWN_DEFAULTS,
  type LhCountdownProps,
} from '../../src/components/lh-countdown/types'
import type { WxComponentOptions, WxComponentInstance } from '../../src/types/wx'

const base: LhCountdownProps = { ...LH_COUNTDOWN_DEFAULTS, time: 60_000 }

/** 模拟组件实例（行为对齐 action-sheet / runtime-smoke 的 FakeInstance） */
interface FakeInstance extends WxComponentInstance {
  events: Array<{ name: string; detail?: Record<string, unknown> }>
  /** 倒计时实例字段（lh-countdown.ts 的 LhCountdownInstance 对齐） */
  timer: ReturnType<typeof setInterval> | null
  endAt: number
  pausedRemaining: number
  remaining: number
  isControlled(): boolean
  buildTokenFlags(props: LhCountdownProps): boolean[]
  startTicker(): void
  stopTicker(): void
  step(): void
  start(): void
  pause(): void
  reset(): void
}

/** 挂载组件：properties 默认值注入 → 方法绑定 → attached */
function mount(
  options: WxComponentOptions,
  initialProps?: Record<string, unknown>,
): FakeInstance {
  const inst: FakeInstance = {
    data: { ...(options.data ?? {}) },
    properties: {},
    events: [],
    timer: null,
    endAt: 0,
    pausedRemaining: 0,
    remaining: 0,
    // 方法占位：下方 methods 循环以组件真实实现覆盖
    isControlled: () => false,
    buildTokenFlags: () => [],
    startTicker: () => {},
    stopTicker: () => {},
    step: () => {},
    start: () => {},
    pause: () => {},
    reset: () => {},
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
      return null
    },
  }
  for (const [key, decl] of Object.entries(options.properties ?? {})) {
    inst.properties[key] = initialProps?.[key] ?? decl.value
  }
  for (const [name, method] of Object.entries(options.methods ?? {})) {
    Object.assign(inst, { [name]: (method as (...a: unknown[]) => unknown).bind(inst) })
  }
  options.lifetimes?.attached?.call(inst)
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

describe('lh-countdown logic（逐段渲染视图状态映射）', () => {
  it('默认值与 LH_COUNTDOWN_DEFAULTS 一致（对齐 share 契约）', () => {
    expect(LH_COUNTDOWN_DEFAULTS.format).toBe('HH:mm:ss')
    expect(LH_COUNTDOWN_DEFAULTS.autoStart).toBe(true)
    expect(LH_COUNTDOWN_DEFAULTS.millisecond).toBe(false)
    expect(LH_COUNTDOWN_DEFAULTS.disabled).toBe(false)
    expect(LH_COUNTDOWN_DEFAULTS.ariaLabel).toBe('')
  })

  it('isCountdownToken：仅识别 DD/HH/mm/ss/S 令牌段', () => {
    expect(isCountdownToken('DD')).toBe(true)
    expect(isCountdownToken('HH')).toBe(true)
    expect(isCountdownToken('mm')).toBe(true)
    expect(isCountdownToken('ss')).toBe(true)
    expect(isCountdownToken('S')).toBe(true)
    // 字面量段（含大小写不匹配的歧义写法）不是令牌
    expect(isCountdownToken(':')).toBe(false)
    expect(isCountdownToken('hh')).toBe(false)
    expect(isCountdownToken('剩余')).toBe(false)
  })

  it('默认格式视图：segments 拆出令牌与字面量，values 本位取值', () => {
    const view = buildCountdownViewState(base, 3_661_222)
    expect(view.segments).toEqual(['HH', ':', 'mm', ':', 'ss'])
    expect(view.values).toMatchObject({ HH: '01', mm: '01', ss: '01', S: '222' })
  })

  it('含 DD 格式：DD 承载整天数、HH 取模 24；无 DD 时 HH 承载总小时数', () => {
    const withDays = buildCountdownViewState(
      { ...base, format: 'DD 天 HH 时 mm 分 ss 秒' },
      93_600_000,
    )
    expect(withDays.values).toMatchObject({ DD: '01', HH: '02', mm: '00', ss: '00' })
    // 26 小时无 DD 令牌：HH = 26（不取模）
    const noDays = buildCountdownViewState({ ...base, format: 'HH:mm:ss' }, 93_600_000)
    expect((noDays.values as Record<string, string>).HH).toBe('26')
  })

  it('毫秒段 S 三位补零；格式串含 S 才渲染该段', () => {
    const view = buildCountdownViewState({ ...base, format: 'ss.S' }, 1_005)
    expect(view.segments).toEqual(['ss', '.', 'S'])
    expect(view.values).toMatchObject({ ss: '01', S: '005' })
  })

  it('负值 / NaN / Infinity 剩余一律钳制为 0（不渲染负数段）', () => {
    for (const bad of [-5_000, Number.NaN, Number.POSITIVE_INFINITY]) {
      const view = buildCountdownViewState(base, bad)
      expect(view.values).toMatchObject({ HH: '00', mm: '00', ss: '00' })
    }
  })

  it('disabled 修饰类；ariaLabel 未传时以格式化文案兜底、传值时优先', () => {
    const disabled = buildCountdownViewState({ ...base, disabled: true }, 1_000)
    expect(disabled.classes).toContain('lh-countdown')
    expect(disabled.classes).toContain('lh-countdown--disabled')

    const fallback = buildCountdownViewState(base, 1_000)
    expect(fallback.ariaLabel).toBe(formatCountdown(1_000, 'HH:mm:ss'))
    const labeled = buildCountdownViewState({ ...base, ariaLabel: '秒杀倒计时' }, 1_000)
    expect(labeled.ariaLabel).toBe('秒杀倒计时')
  })

  it('computeRemaining：墙钟差值换算，钳制 ≥ 0，非有限输入归零', () => {
    expect(computeRemaining(2_000, 500)).toBe(1_500)
    expect(computeRemaining(100, 500)).toBe(0)
    expect(computeRemaining(Number.NaN, 500)).toBe(0)
    expect(computeRemaining(2_000, Number.NaN)).toBe(0)
  })
})

describe('lh-countdown Component 调度（受控 / 非受控 / 暂停 / 重置）', () => {
  let options: WxComponentOptions

  beforeEach(() => {
    vi.useFakeTimers()
    options = createLhCountdownOptions()
  })
  afterEach(() => {
    vi.useRealTimers()
    vi.restoreAllMocks()
  })

  it('properties 默认值与 LH_COUNTDOWN_DEFAULTS 一致（kebab 键归一）', () => {
    const props = options.properties as Record<string, { value?: unknown }>
    expect(props.format?.value).toBe('HH:mm:ss')
    expect(props['auto-start']?.value).toBe(true)
    expect(props.millisecond?.value).toBe(false)
    expect(props.disabled?.value).toBe(false)
    expect(props['aria-label']?.value).toBe('')
    expect(props.time?.value).toBeUndefined()
    expect(props['model-value']?.value).toBeUndefined()
  })

  it('非受控 + autoStart：attached 自驱动 ticker，逐帧抛 change', () => {
    const inst = mount(options, { time: 60_000 })
    // 起步立即一帧：剩余即总时长
    expect(inst.events.filter((e) => e.name === 'change')).toHaveLength(1)
    expect(inst.events[0]).toMatchObject({ name: 'change', detail: { value: 60_000 } })
    expect(inst.data.values).toMatchObject({ mm: '01', ss: '00' })
    expect(inst.data.tokenFlags).toEqual([true, false, true, false, true])

    vi.advanceTimersByTime(250)
    const changes = inst.events.filter((e) => e.name === 'change')
    expect(changes).toHaveLength(2)
    expect(changes[1].detail).toMatchObject({ value: 59_750 })
  })

  it('受控模式（model-value 传入）：attached 不自驱动，observers 随外部推进直显', () => {
    const inst = mount(options, { 'model-value': 5_000 })
    expect(inst.timer).toBeNull()
    expect(inst.data.values).toMatchObject({ mm: '00', ss: '05' })

    patchProps(inst, options, { 'model-value': 4_000 })
    expect(inst.data.values).toMatchObject({ ss: '04' })
    expect(inst.events).toHaveLength(0)
  })

  it('pause 记住剩余，start 恢复后从暂停点继续', () => {
    const inst = mount(options, { time: 60_000 })
    vi.advanceTimersByTime(500)
    inst.pause()
    expect(inst.timer).toBeNull()
    expect(inst.pausedRemaining).toBeCloseTo(59_500, -2)

    vi.advanceTimersByTime(1_000)
    // 暂停期间 ticker 已摘除，不再推进
    expect(inst.remaining).toBeCloseTo(59_500, -2)

    inst.start()
    expect(inst.timer).not.toBeNull()
    expect(inst.remaining).toBeCloseTo(59_500, -2)
    vi.advanceTimersByTime(250)
    expect(inst.remaining).toBeCloseTo(59_250, -2)
  })

  it('reset 回到 time 总时长；autoStart 为真时立即重启 ticker', () => {
    const inst = mount(options, { time: 60_000 })
    vi.advanceTimersByTime(1_000)
    inst.reset()
    expect(inst.remaining).toBe(60_000)
    expect(inst.pausedRemaining).toBe(0)
    expect(inst.timer).not.toBeNull()
    const changes = inst.events.filter((e) => e.name === 'change')
    expect(changes[changes.length - 1].detail).toMatchObject({ value: 60_000 })
  })

  it('autoStart 为假时 reset 只回到总时长，不自驱动', () => {
    const inst = mount(options, { time: 60_000, 'auto-start': false })
    expect(inst.timer).toBeNull()
    vi.advanceTimersByTime(1_000)
    expect(inst.events).toHaveLength(0)

    inst.reset()
    expect(inst.remaining).toBe(60_000)
    expect(inst.timer).toBeNull()
    // reset 抛一帧 change（ surfaces 总时长），但不起 ticker
    expect(inst.events).toHaveLength(1)
  })

  it('disabled：attached 不自启动，start / startTicker 被门控', () => {
    const inst = mount(options, { time: 60_000, disabled: true })
    expect(inst.timer).toBeNull()
    expect(inst.events).toHaveLength(0)
    expect(inst.isControlled()).toBe(false)

    inst.start()
    expect(inst.timer).toBeNull()
  })

  it('归零收口：停止 ticker 并抛 finish', () => {
    const inst = mount(options, { time: 1_000 })
    vi.advanceTimersByTime(1_500)
    expect(inst.remaining).toBe(0)
    expect(inst.timer).toBeNull()
    expect(inst.events.some((e) => e.name === 'finish')).toBe(true)
    expect(inst.data.values).toMatchObject({ HH: '00', mm: '00', ss: '00' })
  })

  it('millisecond：以 16ms 帧率推进（250ms 帧率下同一窗口无第二帧）', () => {
    const fast = mount(options, { time: 10_000, millisecond: true })
    vi.advanceTimersByTime(20)
    expect(fast.events.filter((e) => e.name === 'change').length).toBeGreaterThanOrEqual(2)

    const slow = mount(options, { time: 10_000 })
    vi.advanceTimersByTime(20)
    expect(slow.events.filter((e) => e.name === 'change')).toHaveLength(1)
  })

  it('detached 摘除 ticker', () => {
    const inst = mount(options, { time: 60_000 })
    expect(inst.timer).not.toBeNull()
    options.lifetimes?.detached?.call(inst)
    expect(inst.timer).toBeNull()
  })
})
