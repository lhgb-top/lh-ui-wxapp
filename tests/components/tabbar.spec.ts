/**
 * lh-tabbar 单测：端侧 logic 胶水 + Component 调度模拟
 *
 * - logic 层：视图状态映射（根 / 项级类名、激活下标钳制、角标格式化、
 *   占位换算、激活态图标回退）、项视图序列（禁用、aria、raw 回传）
 * - Component 层：properties 默认值、attached 首屏视图数据、observers
 *   联动、catchtap 抛 update:model-value + select（禁用项与重复激活跳过）
 *
 * share core/tabbar 的钳制 / 格式化 / 类名真源由 share 仓单测覆盖，
 * 此处只测端侧包装与调度消费。
 */
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { createLhTabbarViewState } from '../../src/components/lh-tabbar/logic'
import { createLhTabbarOptions } from '../../src/components/lh-tabbar/lh-tabbar'
import { LH_TABBAR_DEFAULTS, LH_TABBAR_HEIGHT } from '../../src/components/lh-tabbar/types'
import type { WxComponentOptions, WxComponentInstance } from '../../src/types/wx'
import type { LhTabbarItem, LhTabbarProps } from '../../src/components/lh-tabbar/types'
import { clampTabbarIndex, formatTabbarBadge } from '@lh-ui/share/lib/core/tabbar/logic'

const base: LhTabbarProps = { ...LH_TABBAR_DEFAULTS, modelValue: null }

const items: LhTabbarItem[] = [
  { text: '首页', icon: 'home' },
  { text: '发现', icon: 'find', activeIcon: 'find-fill', badge: 5 },
  { text: '消息', icon: 'message', dot: true },
  { text: '我的', icon: 'user', disabled: true },
]

/** 模拟组件实例（行为对齐 runtime-smoke 的 FakeInstance） */
interface FakeInstance extends WxComponentInstance {
  events: Array<{ name: string; detail?: Record<string, unknown> }>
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

describe('lh-tabbar logic（视图状态映射）', () => {
  beforeEach(() => {
    vi.stubGlobal('wx', { nextTick: (cb: () => void) => cb() })
  })

  it('默认值与 LH_TABBAR_DEFAULTS 一致（对齐 share 契约）', () => {
    expect(LH_TABBAR_DEFAULTS).toMatchObject({
      fixed: true,
      placeholder: true,
      safeAreaInsetBottom: true,
    })
    expect(LH_TABBAR_HEIGHT).toBe(50)
  })

  it('默认视图状态：空 items 固底类 + 激活归零 + 占位换算（空列表钳制）', () => {
    const view = createLhTabbarViewState({ ...base })
    expect(view.classes).toEqual([
      'lh-tabbar',
      'lh-tabbar--fixed',
      'lh-tabbar--safe-area',
    ])
    expect(view.activeIndex).toBe(0)
    expect(view.items).toEqual([])
    // 空 items：tabbarPlaceholderHeight(fixed, placeholder, height) 仍换算占位
    expect(view.showPlaceholder).toBe(true)
    expect(view.placeholderHeight).toBe(50)
    expect(clampTabbarIndex(undefined, 0)).toBe(0)
  })

  it('项级类名：激活项 --active、禁用项 --disabled', () => {
    const view = createLhTabbarViewState({ ...base, items })
    expect(view.items[0]?.classes).toEqual(['lh-tabbar__item', 'lh-tabbar__item--active'])
    expect(view.items[1]?.classes).toEqual(['lh-tabbar__item'])
    expect(view.items[3]?.classes).toEqual(['lh-tabbar__item', 'lh-tabbar__item--disabled'])
  })

  it('激活下标钳制：越界回尾、负值归零、非整数截断（share clampTabbarIndex 真源）', () => {
    expect(createLhTabbarViewState({ ...base, items, modelValue: 9 }).activeIndex).toBe(3)
    expect(createLhTabbarViewState({ ...base, items, modelValue: -1 }).activeIndex).toBe(0)
    expect(createLhTabbarViewState({ ...base, items, modelValue: 1.9 }).activeIndex).toBe(1)
    expect(clampTabbarIndex(NaN, 4)).toBe(0)
  })

  it('角标格式化：>99 显示 99+、1-99 数字、badge=true 圆点、dot 与 badge 互斥（badge 优先）', () => {
    expect(formatTabbarBadge(120)).toBe('99+')
    expect(formatTabbarBadge(5)).toBe('5')
    expect(formatTabbarBadge(0)).toBe('')
    expect(formatTabbarBadge(true)).toBe('dot')
    expect(formatTabbarBadge(true, true)).toBe('dot')
    expect(formatTabbarBadge(undefined, true)).toBe('dot')
    const view = createLhTabbarViewState({ ...base, items })
    expect(view.items[1]?.badge).toBe('5')
    expect(view.items[1]?.showBadge).toBe(true)
    expect(view.items[1]?.showDot).toBe(false)
    expect(view.items[2]?.badge).toBe('dot')
    expect(view.items[2]?.showBadge).toBe(false)
    expect(view.items[2]?.showDot).toBe(true)
    expect(view.items[0]?.showBadge).toBe(false)
    expect(view.items[0]?.showDot).toBe(false)
  })

  it('激活态图标回退：激活时 activeIcon 优先、缺省用 icon', () => {
    const view = createLhTabbarViewState({ ...base, items })
    expect(view.items[0]?.icon).toBe('home')
    expect(view.items[1]?.icon).toBe('find')
    // 激活 index=1 时取 activeIcon
    const activeView = createLhTabbarViewState({ ...base, items, modelValue: 1 })
    expect(activeView.items[1]?.icon).toBe('find-fill')
  })

  it('项级 aria：「{text}，第 n 项」，激活项追加「当前」', () => {
    const view = createLhTabbarViewState({ ...base, items })
    expect(view.items[0]?.ariaLabel).toBe('当前首页，第 1 项')
    expect(view.items[1]?.ariaLabel).toBe('发现，第 2 项')
  })

  it('fixed=false → 无 --fixed 修饰类且不占位（tabbarPlaceholderHeight 真源）', () => {
    const view = createLhTabbarViewState({ ...base, items, fixed: false })
    expect(view.classes).toEqual(['lh-tabbar', 'lh-tabbar--safe-area'])
    expect(view.showPlaceholder).toBe(false)
    expect(view.placeholderHeight).toBe(0)
  })

  it('safeAreaInsetBottom=false → 无 --safe-area 修饰类', () => {
    const view = createLhTabbarViewState({ ...base, items, safeAreaInsetBottom: false })
    expect(view.classes).toEqual(['lh-tabbar', 'lh-tabbar--fixed'])
  })

  it('raw 回传：项视图保留原始项数据（select 事件 detail 消费）', () => {
    const view = createLhTabbarViewState({ ...base, items })
    expect(view.items[1]?.raw).toEqual(items[1])
    expect(view.items[3]?.raw.disabled).toBe(true)
  })
})

describe('lh-tabbar Component 调度模拟', () => {
  beforeEach(() => {
    vi.stubGlobal('wx', { nextTick: (cb: () => void) => cb() })
  })

  it('properties 默认值与契约一致', () => {
    const props = createLhTabbarOptions().properties as Record<string, { value?: unknown }>
    expect(props['model-value']?.value).toBe(0)
    expect(props.items?.value).toEqual([])
    expect(props.fixed?.value).toBe(true)
    expect(props.placeholder?.value).toBe(true)
    expect(props['safe-area-inset-bottom']?.value).toBe(true)
  })

  it('attached 产出首屏视图数据（类名 / 激活下标 / 项视图序列）', () => {
    const options = createLhTabbarOptions()
    const inst = mount(options, { items })
    const data = inst.data as Record<string, unknown>
    expect(data.classes).toEqual(['lh-tabbar', 'lh-tabbar--fixed', 'lh-tabbar--safe-area'])
    expect(data.activeIndex).toBe(0)
    expect((data.items as unknown[])).toHaveLength(4)
    expect(data.showPlaceholder).toBe(true)
    expect(data.placeholderHeight).toBe(50)
  })

  it('catchtap 抛 update:model-value + select（detail 含 index 与 item 原始数据）', () => {
    const options = createLhTabbarOptions()
    const inst = mount(options, { items })
    ;(inst as unknown as { onItemClick: (e: unknown) => void }).onItemClick({
      currentTarget: { dataset: { index: '1' } },
    })
    expect(inst.events).toEqual([
      { name: 'update:model-value', detail: { value: 1 } },
      { name: 'select', detail: { index: 1, item: items[1] } },
    ])
  })

  it('禁用项点击：不抛事件（--disabled 置灰，点击无动作）', () => {
    const options = createLhTabbarOptions()
    const inst = mount(options, { items })
    ;(inst as unknown as { onItemClick: (e: unknown) => void }).onItemClick({
      currentTarget: { dataset: { index: '3' } },
    })
    expect(inst.events).toEqual([])
  })

  it('重复激活点击：不抛事件（受控语义，外部已持有激活态）', () => {
    const options = createLhTabbarOptions()
    const inst = mount(options, { items, 'model-value': 1 })
    ;(inst as unknown as { onItemClick: (e: unknown) => void }).onItemClick({
      currentTarget: { dataset: { index: '1' } },
    })
    expect(inst.events).toEqual([])
  })

  it('observers 联动：model-value 变化 → 激活下标与项级类名重算', () => {
    const options = createLhTabbarOptions()
    const inst = mount(options, { items })
    patchProps(inst, options, { 'model-value': 2 })
    const data = inst.data as Record<string, unknown>
    expect(data.activeIndex).toBe(2)
    const viewItems = data.items as Array<{ classes: string[]; icon: string }>
    expect(viewItems[2]?.classes).toContain('lh-tabbar__item--active')
    // 激活回退图标：index=2 无 activeIcon → 用 icon
    expect(viewItems[2]?.icon).toBe('message')
  })

  it('observers 联动：items 变化 → 项视图序列重建', () => {
    const options = createLhTabbarOptions()
    const inst = mount(options, { items })
    patchProps(inst, options, { items: [{ text: '单一', icon: 'home' }] })
    const data = inst.data as Record<string, unknown>
    expect((data.items as unknown[])).toHaveLength(1)
    expect(data.activeIndex).toBe(0)
  })

  it('越界 model-value 经 observers 联动后钳制到尾部', () => {
    const options = createLhTabbarOptions()
    const inst = mount(options, { items })
    patchProps(inst, options, { 'model-value': 99 })
    expect((inst.data as { activeIndex: number }).activeIndex).toBe(3)
  })
})
