/**
 * lh-action-sheet 单测：端侧 logic 胶水 + Component 调度模拟
 *
 * - logic 层：视图状态映射（显隐 / 根类名 / 分组视图序列 / 取消按钮文案 /
 *   无障碍标签）、分组归一（相邻同 group）、禁用判定、危险色与字面色、
 *   遮罩关闭判定（canCloseByMask）
 * - Component 层：properties 默认值、attached 首屏视图数据、observers
 *   联动、visible 门控渲染、catchtap 抛 select / cancel / update:model-value、
 *   遮罩点击 close-on-click-mask 门控、取消文案 locales 兜底
 *
 * share core/action-sheet 的分组 / 禁用 / 关闭判定真源由 share 仓单测覆盖，
 * 此处只测端侧包装与调度消费。
 */
import { beforeEach, describe, expect, it, vi } from 'vitest'
import {
  canCloseByMask,
  createLhActionSheetViewState,
} from '../../src/components/lh-action-sheet/logic'
import { createLhActionSheetOptions } from '../../src/components/lh-action-sheet/lh-action-sheet'
import {
  LH_ACTION_SHEET_CANCEL_FALLBACK,
  LH_ACTION_SHEET_DEFAULTS,
} from '../../src/components/lh-action-sheet/types'
import type { WxComponentOptions, WxComponentInstance } from '../../src/types/wx'
import type { LhActionSheetItem, LhActionSheetProps } from '../../src/components/lh-action-sheet/types'
import {
  groupActionSheetItems,
  showActionSheetCancel,
} from '@lh-ui/share/lib/core/action-sheet/logic'

const base: LhActionSheetProps = { ...LH_ACTION_SHEET_DEFAULTS, modelValue: false }

const items: LhActionSheetItem[] = [
  { name: '拍照' },
  { name: '从相册选择' },
  { name: '保存图片', group: '其他' },
  { name: '删除', group: '其他', color: 'danger' },
  { name: '不可点', disabled: true },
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

describe('lh-action-sheet logic（视图状态映射）', () => {
  beforeEach(() => {
    vi.stubGlobal('wx', { nextTick: (cb: () => void) => cb() })
  })

  it('默认值与 LH_ACTION_SHEET_DEFAULTS 一致（对齐 share 契约）', () => {
    expect(LH_ACTION_SHEET_DEFAULTS).toMatchObject({
      modelValue: false,
      closeOnClickMask: true,
      safeAreaInsetBottom: true,
    })
    expect(LH_ACTION_SHEET_CANCEL_FALLBACK).toBe('取消')
  })

  it('默认视图状态：不可见 + 无 --visible 类 + 取消按钮兜底 + aria 兜底', () => {
    const view = createLhActionSheetViewState({ ...base })
    expect(view.visible).toBe(false)
    expect(view.classes).toEqual(['lh-action-sheet', 'lh-action-sheet--safe-area'])
    expect(view.showCancel).toBe(true)
    expect(view.cancelLabel).toBe('取消')
    expect(view.ariaLabel).toBe('lh-action-sheet')
  })

  it('visible=true → --visible 修饰类（进出过渡由 share styles 承载）', () => {
    const view = createLhActionSheetViewState({ ...base, modelValue: true })
    expect(view.visible).toBe(true)
    expect(view.classes).toContain('lh-action-sheet--visible')
  })

  it('分组归一：相邻同 group 划分一组（share groupActionSheetItems 真源）', () => {
    const view = createLhActionSheetViewState({ ...base, items })
    expect(view.groups).toHaveLength(3)
    expect(view.groups[0]).toHaveLength(2)
    expect(view.groups[1]).toHaveLength(2)
    expect(view.groups[2]).toHaveLength(1)
    expect(groupActionSheetItems([{ name: 'a' }, { name: 'b' }])).toHaveLength(1)
  })

  it('全局下标连续：跨分组 select 事件 detail 的 index 从 0 递增', () => {
    const view = createLhActionSheetViewState({ ...base, items })
    const flat = view.groups.flatMap((g) => g)
    expect(flat.map((it) => it.index)).toEqual([0, 1, 2, 3, 4])
  })

  it('禁用判定：disabled 项 enabled=false（share isActionSheetItemEnabled 真源）', () => {
    const view = createLhActionSheetViewState({ ...base, items })
    expect(view.groups[2]?.[0]?.enabled).toBe(false)
    expect(view.groups[2]?.[0]?.classes).toContain('lh-action-sheet__item--disabled')
    expect(view.groups[0]?.[0]?.enabled).toBe(true)
  })

  it('危险色：color=danger 走 --danger 修饰类，其余字面色内联落到文案节点', () => {
    const view = createLhActionSheetViewState({ ...base, items })
    const danger = view.groups[1]?.[1]
    expect(danger?.classes).toContain('lh-action-sheet__item--danger')
    expect(danger?.itemStyle).toBe('')
    const custom = createLhActionSheetViewState({
      ...base,
      items: [{ name: '自定义', color: '#C45656' }],
    })
    expect(custom.groups[0]?.[0]?.itemStyle).toBe('color: #C45656;')
    expect(custom.groups[0]?.[0]?.classes).not.toContain('lh-action-sheet__item--danger')
  })

  it('二级说明：subname 非空渲染（showSubname 门控）', () => {
    const view = createLhActionSheetViewState({
      ...base,
      items: [{ name: '保存', subname: '保存到本地相册' }],
    })
    expect(view.groups[0]?.[0]?.showSubname).toBe(true)
    expect(view.groups[0]?.[0]?.subname).toBe('保存到本地相册')
  })

  it('取消按钮：显式空串隐藏（share showActionSheetCancel 真源）', () => {
    expect(showActionSheetCancel('')).toBe(false)
    expect(showActionSheetCancel(undefined)).toBe(true)
    const hidden = createLhActionSheetViewState({ ...base, cancelText: '' })
    expect(hidden.showCancel).toBe(false)
    const explicit = createLhActionSheetViewState({ ...base, cancelText: '退出' })
    expect(explicit.showCancel).toBe(true)
    expect(explicit.cancelLabel).toBe('退出')
  })

  it('aria：标题优先，缺省 lh-action-sheet 兜底（share getActionSheetAria 真源）', () => {
    expect(createLhActionSheetViewState({ ...base, title: '选择操作' }).ariaLabel).toBe(
      '选择操作',
    )
    expect(createLhActionSheetViewState({ ...base }).ariaLabel).toBe('lh-action-sheet')
  })

  it('遮罩关闭判定：close-on-click-mask=false 时遮罩点击不关闭（share canCloseActionSheet 真源）', () => {
    expect(canCloseByMask({ ...base })).toBe(true)
    expect(canCloseByMask({ ...base, closeOnClickMask: false })).toBe(false)
  })
})

describe('lh-action-sheet Component 调度模拟', () => {
  beforeEach(() => {
    vi.stubGlobal('wx', { nextTick: (cb: () => void) => cb() })
  })

  it('properties 默认值与契约一致', () => {
    const props = createLhActionSheetOptions().properties as Record<string, { value?: unknown }>
    expect(props['model-value']?.value).toBe(false)
    expect(props.items?.value).toEqual([])
    expect(props.title?.value).toBe('')
    expect(props['cancel-text']?.value).toBe(null)
    expect(props['close-on-click-mask']?.value).toBe(true)
    expect(props['safe-area-inset-bottom']?.value).toBe(true)
  })

  it('attached 产出首屏视图数据（visible 门控字段 + 分组视图序列）', () => {
    const options = createLhActionSheetOptions()
    const inst = mount(options, { items })
    const data = inst.data as Record<string, unknown>
    expect(data.visible).toBe(false)
    expect((data.groups as unknown[])).toHaveLength(3)
    expect(data.showCancel).toBe(true)
    expect(data.cancelLabel).toBe('取消')
  })

  it('observers 联动：model-value true→visible + --visible 修饰类', () => {
    const options = createLhActionSheetOptions()
    const inst = mount(options, { items })
    patchProps(inst, options, { 'model-value': true })
    const data = inst.data as Record<string, unknown>
    expect(data.visible).toBe(true)
    expect((data.classes as string[])).toContain('lh-action-sheet--visible')
  })

  it('catchtap 抛 select + update:model-value（detail 含跨分组连续 index 与原始 item）', () => {
    const options = createLhActionSheetOptions()
    const inst = mount(options, { items, 'model-value': true })
    ;(inst as unknown as { onItemClick: (e: unknown) => void }).onItemClick({
      currentTarget: { dataset: { index: '3' } },
    })
    expect(inst.events).toEqual([
      { name: 'select', detail: { index: 3, item: items[3] } },
      { name: 'update:model-value', detail: { value: false } },
    ])
  })

  it('禁用项点击：不抛事件（置灰不可点）', () => {
    const options = createLhActionSheetOptions()
    const inst = mount(options, { items, 'model-value': true })
    ;(inst as unknown as { onItemClick: (e: unknown) => void }).onItemClick({
      currentTarget: { dataset: { index: '4' } },
    })
    expect(inst.events).toEqual([])
  })

  it('取消按钮：抛 cancel + update:model-value', () => {
    const options = createLhActionSheetOptions()
    const inst = mount(options, { items, 'model-value': true })
    ;(inst as unknown as { onCancelTap: () => void }).onCancelTap()
    expect(inst.events).toEqual([
      { name: 'cancel', detail: {} },
      { name: 'update:model-value', detail: { value: false } },
    ])
  })

  it('遮罩点击：close-on-click-mask 默认允许 → 抛 update:model-value 关闭', () => {
    const options = createLhActionSheetOptions()
    const inst = mount(options, { items, 'model-value': true })
    ;(inst as unknown as { onMaskTap: () => void }).onMaskTap()
    expect(inst.events).toEqual([{ name: 'update:model-value', detail: { value: false } }])
  })

  it('遮罩点击：close-on-click-mask=false → 不关闭（无事件产出）', () => {
    const options = createLhActionSheetOptions()
    const inst = mount(options, { items, 'model-value': true, 'close-on-click-mask': false })
    ;(inst as unknown as { onMaskTap: () => void }).onMaskTap()
    expect(inst.events).toEqual([])
  })

  it('取消文案 locales 兜底：cancel-text 未传时 cancelLabel 为「取消」', () => {
    const options = createLhActionSheetOptions()
    const inst = mount(options, { items })
    expect((inst.data as { cancelLabel: string }).cancelLabel).toBe('取消')
    // 显式文案透传
    const inst2 = mount(options, { items, 'cancel-text': '不了' })
    expect((inst2.data as { cancelLabel: string }).cancelLabel).toBe('不了')
  })
})
