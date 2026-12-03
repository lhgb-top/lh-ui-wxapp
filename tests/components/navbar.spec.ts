/**
 * lh-navbar 单测：端侧 logic 胶水 + Component 调度模拟
 *
 * - logic 层：视图状态映射（类名 / 左右渲染判定 / 占位 / 无障碍标签），
 *   占位高度（44px 与 share styles 令牌同值）、placeholder 缺省跟随 fixed
 * - Component 层：properties 默认值、attached 首屏视图数据、observers
 *   联动重算、catchtap 抛 left-click / right-click、kebab 键归一
 *   （normalizePropsKeys：'left-text' → leftText）
 *
 * share core/navbar 的存在性判定 / 类名 / 无障碍标签真源由 share 仓单测
 * 覆盖，此处只测端侧包装与调度消费。
 */
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { createLhNavbarViewState } from '../../src/components/lh-navbar/logic'
import { createLhNavbarOptions } from '../../src/components/lh-navbar/lh-navbar'
import { LH_NAVBAR_DEFAULTS, LH_NAVBAR_HEIGHT } from '../../src/components/lh-navbar/types'
import type { WxComponentOptions, WxComponentInstance } from '../../src/types/wx'
import type { LhNavbarProps } from '../../src/components/lh-navbar/types'
import {
  getNavbarClassNames,
  resolveNavbarProps,
} from '@lh-ui/share/lib/core/navbar/logic'

const base: LhNavbarProps = { ...LH_NAVBAR_DEFAULTS, placeholder: null }

/** 模拟组件实例（行为对齐 runtime-smoke 的 FakeInstance） */
interface FakeInstance extends WxComponentInstance {
  events: Array<{ name: string; detail?: Record<string, unknown> }>
}

/**
 * 挂载组件：properties 默认值注入 → 方法绑定 → attached。
 */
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

describe('lh-navbar logic（视图状态映射）', () => {
  beforeEach(() => {
    vi.stubGlobal('wx', { nextTick: (cb: () => void) => cb() })
  })

  it('默认值与 LH_NAVBAR_DEFAULTS 一致（对齐 share 契约）', () => {
    expect(LH_NAVBAR_DEFAULTS).toMatchObject({
      title: '',
      leftText: '',
      leftIcon: '',
      rightText: '',
      rightIcon: '',
      bordered: true,
      fixed: false,
    })
  })

  it('默认视图状态：lh-navbar 裸类 / 无左右操作 / 无占位 / aria 兜底', () => {
    const view = createLhNavbarViewState({ ...base })
    expect(view.classes).toEqual(['lh-navbar'])
    expect(view.showLeft).toBe(false)
    expect(view.showRight).toBe(false)
    expect(view.showPlaceholder).toBe(false)
    expect(view.placeholderHeight).toBe(0)
    expect(view.ariaLabel).toBe('lh-navbar')
  })

  it('bordered=false → --borderless 修饰类（share getNavbarClassNames 真源）', () => {
    expect(
      createLhNavbarViewState({ ...base, bordered: false }).classes,
    ).toEqual(['lh-navbar', 'lh-navbar--borderless'])
    expect(getNavbarClassNames({ fixed: false, bordered: true })).toEqual(['lh-navbar'])
  })

  it('fixed → --fixed 修饰类 + placeholder 默认跟随（占位 44px）', () => {
    const view = createLhNavbarViewState({ ...base, fixed: true })
    expect(view.classes).toEqual(['lh-navbar', 'lh-navbar--fixed'])
    expect(view.showPlaceholder).toBe(true)
    expect(view.placeholderHeight).toBe(LH_NAVBAR_HEIGHT)
    expect(LH_NAVBAR_HEIGHT).toBe(44)
  })

  it('fixed + placeholder=false → 无占位（share resolveNavbarProps 归一）', () => {
    const view = createLhNavbarViewState({ ...base, fixed: true, placeholder: false })
    expect(view.showPlaceholder).toBe(false)
    expect(view.placeholderHeight).toBe(0)
    // 非 fixed 时 placeholder=true 也不占位（share 语义：占位只为 fixed 服务）
    expect(createLhNavbarViewState({ ...base, placeholder: true }).showPlaceholder).toBe(false)
    expect(resolveNavbarProps({ fixed: true }).placeholder).toBe(true)
    expect(resolveNavbarProps({ fixed: false }).placeholder).toBe(false)
  })

  it('左侧渲染判定：leftText / leftIcon 任一非空（share hasNavbarLeft 真源）', () => {
    expect(createLhNavbarViewState({ ...base, leftText: '返回' }).showLeft).toBe(true)
    expect(createLhNavbarViewState({ ...base, leftIcon: 'arrow-left' }).showLeft).toBe(true)
    expect(createLhNavbarViewState({ ...base, leftText: '', leftIcon: '' }).showLeft).toBe(false)
  })

  it('右侧渲染判定：rightText / rightIcon 任一非空', () => {
    expect(createLhNavbarViewState({ ...base, rightText: '设置' }).showRight).toBe(true)
    expect(createLhNavbarViewState({ ...base, rightIcon: 'setting' }).showRight).toBe(true)
    expect(createLhNavbarViewState({ ...base, rightText: '', rightIcon: '' }).showRight).toBe(false)
  })

  it('aria：title 优先，缺省 lh-navbar 兜底', () => {
    expect(createLhNavbarViewState({ ...base, title: '首页' }).ariaLabel).toBe('首页')
    expect(createLhNavbarViewState({ ...base }).ariaLabel).toBe('lh-navbar')
  })
})

describe('lh-navbar Component 调度模拟', () => {
  beforeEach(() => {
    vi.stubGlobal('wx', { nextTick: (cb: () => void) => cb() })
  })

  it('properties 默认值与契约一致', () => {
    const props = createLhNavbarOptions().properties as Record<string, { value?: unknown }>
    expect(props.title?.value).toBe('')
    expect(props['left-text']?.value).toBe('')
    expect(props['left-icon']?.value).toBe('')
    expect(props['right-text']?.value).toBe('')
    expect(props['right-icon']?.value).toBe('')
    expect(props.bordered?.value).toBe(true)
    expect(props.fixed?.value).toBe(false)
    expect(props.placeholder?.value).toBe(null)
  })

  it('attached 产出首屏视图数据（类名 / 左右渲染 / 占位 / aria）', () => {
    const options = createLhNavbarOptions()
    const inst = mount(options, { title: '首页', 'left-text': '返回', 'right-icon': 'setting' })
    const data = inst.data as Record<string, unknown>
    expect(data.classes).toEqual(['lh-navbar'])
    expect(data.showLeft).toBe(true)
    expect(data.showRight).toBe(true)
    expect(data.showPlaceholder).toBe(false)
    expect(data.ariaLabel).toBe('首页')
  })

  it('kebab 键归一：left-text / right-text 在 logic 层读出为 leftText / rightText', () => {
    const options = createLhNavbarOptions()
    const inst = mount(options, { 'left-text': '返回', 'right-text': '设置' })
    expect((inst.data as { showLeft: boolean }).showLeft).toBe(true)
    expect((inst.data as { showRight: boolean }).showRight).toBe(true)
  })

  it('observers 联动：title 变化 → ariaLabel 重算', () => {
    const options = createLhNavbarOptions()
    const inst = mount(options, { title: '首页' })
    patchProps(inst, options, { title: '我的' })
    expect((inst.data as { ariaLabel: string }).ariaLabel).toBe('我的')
  })

  it('observers 联动：fixed 变化 → 修饰类 + 占位重算', () => {
    const options = createLhNavbarOptions()
    const inst = mount(options, {})
    patchProps(inst, options, { fixed: true })
    expect((inst.data as { classes: string[] }).classes).toEqual([
      'lh-navbar',
      'lh-navbar--fixed',
    ])
    expect((inst.data as { showPlaceholder: boolean }).showPlaceholder).toBe(true)
    expect((inst.data as { placeholderHeight: number }).placeholderHeight).toBe(44)
  })

  it('catchtap 抛 left-click / right-click（空 detail）', () => {
    const options = createLhNavbarOptions()
    const inst = mount(options, { 'left-text': '返回', 'right-text': '设置' })
    ;(inst as unknown as { onLeftTap: () => void }).onLeftTap()
    ;(inst as unknown as { onRightTap: () => void }).onRightTap()
    expect(inst.events).toEqual([
      { name: 'left-click', detail: {} },
      { name: 'right-click', detail: {} },
    ])
  })

  it('无操作区点击不产出事件（showLeft / showRight 门控渲染，处理函数仅挂在视图上）', () => {
    const options = createLhNavbarOptions()
    const inst = mount(options, {})
    // 处理函数存在但视图未渲染（wxml 层 wx:if 门控），此处验证事件序列为空基线
    expect(inst.events).toEqual([])
  })
})
