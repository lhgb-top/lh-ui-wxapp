/**
 * lh-floating-panel 单测：端侧 logic 胶水 + Component 调度模拟（touch 拖拽）
 *
 * - logic 层：锚点归一（buildAnchors：默认回退 / 百分比换算 / 升序去重）、
 *   受控档位归一（normalizeModelIndex：null / 越界 / 非有限值）、
 *   视图状态（类名 [--content-draggable] [--safe-area] [--dragging] /
 *   面板高度 / aria 标签）、松手吸附（resolveSnap）
 * - Component 层：properties 默认值、attached 首屏高度（默认锚点
 *   [60, '40%']，视口 667 → 60px）、受控 model-value 变化重算高度、
 *   touch 拖拽跟手（computeDragHeight 钳制）与松手吸附（change /
 *   heightChange / update:model-value）、disabled 禁拖、
 *   content-draggable=false 内容区不拖、safe-area 类
 *
 * share core/floating-panel 的锚点几何由 share 仓单测覆盖，此处只测
 * 端侧包装与调度消费（wx.getSystemInfoSync().windowHeight 视口度量）。
 */
import { beforeEach, describe, expect, it, vi } from 'vitest'
import {
  buildAnchors,
  createLhFloatingPanelViewState,
  normalizeModelIndex,
  resolveSnap,
} from '../../src/components/lh-floating-panel/logic'
import { createLhFloatingPanelOptions } from '../../src/components/lh-floating-panel/lh-floating-panel'
import { LH_FLOATING_PANEL_DEFAULTS } from '../../src/components/lh-floating-panel/types'
import type { WxComponentOptions, WxComponentInstance } from '../../src/types/wx'
import type { LhFloatingPanelProps } from '../../src/components/lh-floating-panel/types'

const base: LhFloatingPanelProps = { ...LH_FLOATING_PANEL_DEFAULTS }

/** 视口高度（测试基准；默认锚点 40% → 266.8） */
const VIEWPORT_H = 667

/** 模拟组件实例（行为对齐 runtime-smoke 的 FakeInstance） */
interface FakeInstance extends WxComponentInstance {
  events: Array<{ name: string; detail?: Record<string, unknown> }>
  // 组件方法（mount 时以实例为 this 绑定；类型声明供 spec 直接调用）
  onTouchStart(event: {
    touches?: Array<{ clientY?: number }>
    currentTarget?: { dataset?: Record<string, unknown> }
  }): void
  onTouchMove(event: { touches?: Array<{ clientY?: number }> }): void
  onTouchEnd(): void
}

/** 挂载组件：properties 默认值注入 → 方法绑定 → attached */
function mount(
  options: WxComponentOptions,
  initialProps?: Record<string, unknown>,
): FakeInstance {
  // 方法字段经 Object.assign 注入（字面量不携带，先断言 FakeInstance）
  const inst = {
    data: { ...(options.data ?? {}) },
    properties: {} as Record<string, unknown>,
    events: [] as FakeInstance['events'],
    setData(d: Record<string, unknown>) {
      Object.assign(inst.data, d)
      // 框架行为：组件内部 setData 可以写 properties 键（applySnap 回写
      // model-value），同步回 properties 供后续受控断言
      for (const key of Object.keys(d)) {
        if (key in inst.properties) inst.properties[key] = d[key]
      }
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
  } as unknown as FakeInstance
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

/** 触摸事件（touches[0].clientY + currentTarget.dataset.zone） */
function touch(clientY: number, zone?: string) {
  return {
    touches: [{ clientY }],
    currentTarget: { dataset: zone ? { zone } : {} },
  }
}

/** wx 全局 stub（视口 667 × 375，dpr=2） */
function makeWxStub() {
  return {
    getWindowInfo: () => ({ windowWidth: 375, windowHeight: VIEWPORT_H, pixelRatio: 2 }),
    getSystemInfoSync: () => ({ windowWidth: 375, windowHeight: VIEWPORT_H, pixelRatio: 2 }),
    // measure 工具的 hasWxRuntime 判定键（存在即视为小程序运行时）
    createSelectorQuery: () => null,
  }
}

describe('lh-floating-panel logic（锚点归一）', () => {
  beforeEach(() => {
    vi.stubGlobal('wx', makeWxStub())
  })

  it('buildAnchors：空列表回退默认 [60, "40%"]（百分比按视口换算 + 升序）', () => {
    const anchors = buildAnchors(base, VIEWPORT_H)
    expect(anchors.raw).toEqual([60, '40%'])
    expect(anchors.px).toEqual([60, 266.8])
  })

  it('buildAnchors：百分比 / px / 去重 / 升序归一', () => {
    const anchors = buildAnchors({ ...base, anchors: ['50%', 100, 100, '20%'] }, VIEWPORT_H)
    expect(anchors.px).toEqual([100, 133.4, 333.5])
  })

  it('normalizeModelIndex：null → 0 / 越界钳制 / 非有限值 → 0', () => {
    expect(normalizeModelIndex(null, 3)).toBe(0)
    expect(normalizeModelIndex(undefined, 3)).toBe(0)
    expect(normalizeModelIndex(1, 3)).toBe(1)
    expect(normalizeModelIndex(5, 3)).toBe(2)
    expect(normalizeModelIndex(-1, 3)).toBe(0)
    expect(normalizeModelIndex(Number.NaN, 3)).toBe(0)
    expect(normalizeModelIndex(1, 0)).toBe(0)
  })
})

describe('lh-floating-panel logic（视图状态）', () => {
  beforeEach(() => {
    vi.stubGlobal('wx', makeWxStub())
  })

  it('默认视图状态：类名 / 面板高度（默认锚点档 0 → 60px）/ aria', () => {
    const px = buildAnchors(base, VIEWPORT_H).px
    const view = createLhFloatingPanelViewState(base, px)
    expect(view.classes).toEqual([
      'lh-floating-panel',
      'lh-floating-panel--content-draggable',
      'lh-floating-panel--safe-area',
    ])
    expect(view.panelHeight).toBe(60)
    expect(view.ariaLabel).toBe('悬浮面板 第 1 / 2 档')
  })

  it('受控档位：model-value=1 → 面板高度 = 第二档（266.8px）', () => {
    const px = buildAnchors(base, VIEWPORT_H).px
    expect(createLhFloatingPanelViewState({ ...base, modelValue: 1 }, px).panelHeight).toBe(266.8)
  })

  it('类名开关：disabled 驱动 --disabled，拖拽中驱动 --dragging', () => {
    const px = buildAnchors(base, VIEWPORT_H).px
    expect(
      createLhFloatingPanelViewState({ ...base, disabled: true }, px).classes,
    ).toContain('lh-floating-panel--disabled')
    const dragging = createLhFloatingPanelViewState(base, px, { dragging: true, dragHeight: 150 })
    expect(dragging.classes).toContain('lh-floating-panel--dragging')
    expect(dragging.panelHeight).toBe(150)
  })

  it('safe-area-inset-bottom=false 时无 --safe-area 类', () => {
    const px = buildAnchors(base, VIEWPORT_H).px
    expect(
      createLhFloatingPanelViewState({ ...base, safeAreaInsetBottom: false }, px).classes,
    ).not.toContain('lh-floating-panel--safe-area')
  })

  it('resolveSnap：拖拽高度 → 最近锚点（index + height）', () => {
    const px = buildAnchors(base, VIEWPORT_H).px
    expect(resolveSnap(150, px)).toEqual({ index: 0, height: 60 })
    expect(resolveSnap(200, px)).toEqual({ index: 1, height: 266.8 })
    expect(resolveSnap(266.8, px)).toEqual({ index: 1, height: 266.8 })
  })
})

describe('lh-floating-panel Component 调度模拟', () => {
  beforeEach(() => {
    vi.stubGlobal('wx', makeWxStub())
  })

  it('properties 默认值与契约一致', () => {
    const props = createLhFloatingPanelOptions().properties as Record<string, { value?: unknown }>
    expect(props.anchors?.value).toEqual([])
    expect(props['model-value']?.value).toBe(0)
    expect(props['content-draggable']?.value).toBe(true)
    expect(props['safe-area-inset-bottom']?.value).toBe(true)
    expect(props.disabled?.value).toBe(false)
  })

  it('attached 产出首屏视图数据：默认高度 60px（默认锚点 [60, "40%"] 档 0）', () => {
    const options = createLhFloatingPanelOptions()
    const inst = mount(options)
    const data = inst.data as Record<string, unknown>
    expect(data.classes).toContain('lh-floating-panel')
    expect(data.panelHeight).toBe(60)
    expect(data.ariaLabel).toBe('悬浮面板 第 1 / 2 档')
    expect((inst as unknown as { viewportHeight: number }).viewportHeight).toBe(VIEWPORT_H)
  })

  it('自定义锚点：首屏高度取档 0（anchors=[100,200,300] → 100px）', () => {
    const options = createLhFloatingPanelOptions()
    const inst = mount(options, { anchors: [100, 200, 300] })
    expect((inst.data as { panelHeight: number }).panelHeight).toBe(100)
    expect((inst.data as { ariaLabel: string }).ariaLabel).toBe('悬浮面板 第 1 / 3 档')
  })

  it('受控优先：外部 model-value 变化 → 面板高度重算（静默无事件）', () => {
    const options = createLhFloatingPanelOptions()
    const inst = mount(options)
    patchProps(inst, options, { 'model-value': 1 })
    expect((inst.data as { panelHeight: number }).panelHeight).toBe(266.8)
    expect(inst.events).toEqual([])
  })

  it('observers 联动：anchors 变化 → 面板高度重算', () => {
    const options = createLhFloatingPanelOptions()
    const inst = mount(options, { 'model-value': 1 })
    expect((inst.data as { panelHeight: number }).panelHeight).toBe(266.8)
    patchProps(inst, options, { anchors: [100, 200, 300] })
    expect((inst.data as { panelHeight: number }).panelHeight).toBe(200)
  })

  it('touch 拖拽吸附：跟手（--dragging）→ 松手吸附最近档 → change / heightChange / update:model-value', () => {
    const options = createLhFloatingPanelOptions()
    const inst = mount(options, { anchors: [100, 200, 300] })
    // 起点面板高 100（档 0），指针 y=600；上拖到 500 → 高度 200（档 1）
    inst.onTouchStart(touch(600, 'header'))
    expect((inst.data as { classes: string[] }).classes).toContain('lh-floating-panel--dragging')
    inst.onTouchMove(touch(500))
    expect((inst.data as { panelHeight: number }).panelHeight).toBe(200)
    inst.onTouchEnd()
    const names = inst.events.map((e) => e.name)
    expect(names).toEqual(['update:model-value', 'change', 'heightChange'])
    expect(inst.events[0]?.detail).toEqual({ value: 1 })
    expect(inst.events[1]?.detail).toEqual({ index: 1 })
    expect(inst.events[2]?.detail).toEqual({ height: 200 })
    expect((inst.data as { panelHeight: number }).panelHeight).toBe(200)
    expect((inst.data as { classes: string[] }).classes).not.toContain('lh-floating-panel--dragging')
  })

  it('拖拽钳制：下拖越过最小锚点不收负，上拖越过最大锚点不过界', () => {
    const options = createLhFloatingPanelOptions()
    const inst = mount(options, { anchors: [100, 200, 300] })
    inst.onTouchStart(touch(600, 'header'))
    inst.onTouchMove(touch(700))
    expect((inst.data as { panelHeight: number }).panelHeight).toBe(100)
    inst.onTouchMove(touch(100))
    expect((inst.data as { panelHeight: number }).panelHeight).toBe(300)
    inst.onTouchEnd()
    expect(inst.events.map((e) => e.name)).toEqual(['update:model-value', 'change', 'heightChange'])
  })

  it('半档吸附：拖到两档中点附近吸附较低档（nearestAnchorIndex 语义）', () => {
    const options = createLhFloatingPanelOptions()
    const inst = mount(options, { anchors: [100, 200, 300] })
    inst.onTouchStart(touch(600, 'header'))
    inst.onTouchMove(touch(550))
    // 高度 150：距 100 与 200 各 50，并列取较低档
    inst.onTouchEnd()
    expect(inst.events[1]?.detail).toEqual({ index: 0 })
    expect(inst.events[2]?.detail).toEqual({ height: 100 })
  })

  it('内容区拖拽：content-draggable=true 时内容区 touch 起拖', () => {
    const options = createLhFloatingPanelOptions()
    const inst = mount(options, { anchors: [100, 200, 300] })
    inst.onTouchStart(touch(600, 'content'))
    inst.onTouchMove(touch(500))
    expect((inst.data as { panelHeight: number }).panelHeight).toBe(200)
    inst.onTouchEnd()
    expect(inst.events[1]?.detail).toEqual({ index: 1 })
  })

  it('content-draggable=false：内容区 touch 不起拖，头部仍可拖', () => {
    const options = createLhFloatingPanelOptions()
    const inst = mount(options, { anchors: [100, 200, 300], 'content-draggable': false })
    inst.onTouchStart(touch(600, 'content'))
    inst.onTouchMove(touch(500))
    inst.onTouchEnd()
    expect(inst.events).toEqual([])
    expect((inst.data as { panelHeight: number }).panelHeight).toBe(100)
    // 头部把手区仍可拖
    inst.onTouchStart(touch(600, 'header'))
    inst.onTouchMove(touch(500))
    inst.onTouchEnd()
    expect(inst.events[1]?.detail).toEqual({ index: 1 })
    // 内容区不可拖时类名不带 --content-draggable
    expect((inst.data as { classes: string[] }).classes).not.toContain(
      'lh-floating-panel--content-draggable',
    )
  })

  it('disabled：拖拽完全禁用（无事件、高度不动）', () => {
    const options = createLhFloatingPanelOptions()
    const inst = mount(options, { anchors: [100, 200, 300], disabled: true })
    expect((inst.data as { classes: string[] }).classes).toContain('lh-floating-panel--disabled')
    inst.onTouchStart(touch(600, 'header'))
    inst.onTouchMove(touch(500))
    inst.onTouchEnd()
    expect(inst.events).toEqual([])
    expect((inst.data as { panelHeight: number }).panelHeight).toBe(100)
  })

  it('受控回写：applySnap 后 model-value 回写且再次受控变化仍生效', () => {
    const options = createLhFloatingPanelOptions()
    const inst = mount(options, { anchors: [100, 200, 300] })
    inst.onTouchStart(touch(600, 'header'))
    inst.onTouchMove(touch(500))
    inst.onTouchEnd()
    expect(inst.properties['model-value']).toBe(1)
    // 外部再改档位：受控优先，高度跟随
    patchProps(inst, options, { 'model-value': 2 })
    expect((inst.data as { panelHeight: number }).panelHeight).toBe(300)
  })

  it('getSystemInfoSync 兜底：无 getWindowInfo 时取 windowHeight', () => {
    vi.stubGlobal('wx', {
      getSystemInfoSync: () => ({ windowWidth: 375, windowHeight: 812, pixelRatio: 3 }),
      createSelectorQuery: () => null,
    })
    const options = createLhFloatingPanelOptions()
    const inst = mount(options)
    expect((inst as unknown as { viewportHeight: number }).viewportHeight).toBe(812)
    // 默认锚点 40% × 812 = 324.8
    expect((inst.data as { panelHeight: number }).panelHeight).toBe(60)
  })
})
