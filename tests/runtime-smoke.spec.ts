/**
 * 组件运行时烟雾测试（模拟小程序 Component 运行时）
 *
 * 单测只覆盖 logic 层纯函数；本 spec 模拟小程序框架对 Component options
 * 的运行时调度——properties 默认值注入 / lifetimes.attached / observers
 * （按观察键传入新值）/ setData / triggerEvent / relations 节点联动，
 * 把每个组件工厂的完整胶水链路跑一遍，覆盖以下盲区：
 *
 * - attached → 首屏视图数据（classes / 派生 data）是否产出
 * - properties 变化 → observers 联动（含 kebab-case 键归一，曾因此类失效）
 * - relations 父子联动（timeline 的 alternate 交替侧与末项下发）
 * - triggerEvent 事件产出（alert close）
 *
 * 【边界】这是胶水层调度模拟，不等同真机渲染——真验证仍需开发者工具打开
 * miniprogram/ 预览（AGENTS.md「真验证不可替代」）。
 */
import { describe, expect, it } from 'vitest'
import * as index from '../src/index'
import { LH_WXAPP_COMPONENTS, LH_WXAPP_HOSTS } from '../src/index'
import type { WxComponentOptions, WxComponentInstance } from '../src/types/wx'

/** 值是否实际变化（基元 Object.is；对象走 JSON 深比较近似框架行为） */
function isChanged(prev: unknown, next: unknown): boolean {
  if (Object.is(prev, next)) return false
  if (typeof prev === 'object' && prev !== null && typeof next === 'object' && next !== null) {
    return JSON.stringify(prev) !== JSON.stringify(next)
  }
  return true
}

/** lh-<kebab> → createLh<Pascal>Options 工厂名（kebab→Pascal 的特例显式登记） */
const PASCAL_OVERRIDES: Record<string, string> = {
  'lh-backtop': 'BackTop',
}

function factoryFor(name: string): () => WxComponentOptions {
  const pascal =
    PASCAL_OVERRIDES[name] ??
    name
      .replace(/^lh-/, '')
      .replace(/(^|-)([a-z])/g, (_m, _sep, c: string) => c.toUpperCase())
  const fn = (index as unknown as Record<string, unknown>)[`createLh${pascal}Options`]
  if (typeof fn !== 'function') throw new Error(`${name} 缺 createLh${pascal}Options 工厂`)
  return fn as () => WxComponentOptions
}

/** 模拟组件实例（setData / triggerEvent / getRelationNodes 行为对齐框架） */
interface FakeInstance extends WxComponentInstance {
  events: Array<{ name: string; detail?: Record<string, unknown> }>
  relationNodes: Record<string, FakeInstance[]>
}

function mount(options: WxComponentOptions, initialProps?: Record<string, unknown>): FakeInstance {
  const inst: FakeInstance = {
    data: { ...(options.data ?? {}) },
    properties: {},
    events: [],
    relationNodes: {},
    setData(d: Record<string, unknown>) {
      // 框架行为：值未变化的键不重触发 observers（badge 的 observer 回写
      // data.hidden 但值恒定，靠此打破循环）
      const changedKeys: string[] = []
      for (const [k, v] of Object.entries(d)) {
        const prev = (inst.data as Record<string, unknown>)[k]
        if (!isChanged(prev, v)) continue
        changedKeys.push(k)
      }
      Object.assign(inst.data, d)
      if (changedKeys.length === 0) return
      // data 字段变化同样触发 observers（observers 可观察 data 字段，
      // timeline-item 的 position 下发即经此路径联动 classes）
      for (const [keyStr, handler] of Object.entries(options.observers ?? {})) {
        const keys = keyStr.split(',').map((k) => k.trim())
        if (changedKeys.some((k) => keys.includes(k))) {
          const args = keys.map((k) =>
            inst.properties[k] !== undefined ? inst.properties[k] : inst.data[k],
          )
          ;(handler as (...args: unknown[]) => unknown).apply(inst, args)
        }
      }
    },
    triggerEvent(name: string, detail?: Record<string, unknown>) {
      inst.events.push({ name, detail })
    },
    getRelationNodes(selector: string) {
      return inst.relationNodes[selector] ?? []
    },
    createSelectorQuery() {
      return null
    },
  }
  // properties 默认值注入（框架行为：未传值取声明默认值）
  for (const [key, decl] of Object.entries(options.properties ?? {})) {
    inst.properties[key] = initialProps?.[key] ?? decl.value
  }
  // 绑定方法 this（relations 与事件方法需要以实例为 this 调用）
  for (const [name, method] of Object.entries(options.methods ?? {})) {
    const bound = (method as (...args: unknown[]) => unknown).bind(inst)
    Object.assign(inst, { [name]: bound })
  }
  options.lifetimes?.attached?.call(inst)
  return inst
}

/** properties 变化 → 触发相关 observers（按观察键传入新值，对齐框架调度） */
function patchProps(inst: FakeInstance, options: WxComponentOptions, patch: Record<string, unknown>) {
  Object.assign(inst.properties, patch)
  for (const [keyStr, handler] of Object.entries(options.observers ?? {})) {
    const keys = keyStr.split(',').map((k) => k.trim())
    if (Object.keys(patch).some((k) => keys.includes(k))) {
      const args = keys.map((k) => inst.properties[k])
      ;(handler as (...args: unknown[]) => unknown).apply(inst, args)
    }
  }
}

describe('运行时挂载冒烟（全部组件）', () => {
  it('attached 后全部组件产出首屏视图数据', () => {
    for (const name of [...LH_WXAPP_COMPONENTS, ...LH_WXAPP_HOSTS]) {
      const options = factoryFor(name)()
      const initialData = { ...(options.data ?? {}) }
      const inst = mount(options)
      const classes = inst.data.classes
      // 声明了 classes 数组的组件：attached 后应非空
      if (Array.isArray(classes)) {
        expect((classes as string[]).length, `${name}: attached 后 classes 非空`).toBeGreaterThan(0)
      }
      // 未声明 classes 的组件（如 lh-input 用分散视图字段）：attached 至少写回一个字段；
      // 纯透传组件（如 lh-tab-pane 无派生态）允许无产出
      const changed = Object.keys(inst.data).some(
        (k) => !Object.is(inst.data[k], initialData[k]),
      )
      const PASS_THROUGH = new Set(['lh-tab-pane'])
      expect(changed || PASS_THROUGH.has(name), `${name}: attached 未产出任何视图数据`).toBe(true)
    }
  })

  it('properties 默认值与声明一致（挂载初始态）', () => {
    const inst = mount(factoryFor('lh-statistic')())
    expect(inst.properties.separator).toBe(',')
    expect(inst.properties.value).toBe(0)
  })
})

describe('M-w6 observers 联动（kebab 键归一）', () => {
  it('statistic: value/precision/separator 变化重算展示文案', () => {
    const inst = mount(factoryFor('lh-statistic')())
    expect(inst.data.displayValue).toBe('0')
    patchProps(inst, factoryFor('lh-statistic')(), { value: 1234567.89, precision: 2 })
    expect(inst.data.displayValue).toBe('1,234,567.89')
  })

  it('alert: kebab 键 show-icon / closable 驱动修饰类', () => {
    const options = factoryFor('lh-alert')()
    const inst = mount(options)
    patchProps(inst, options, { 'show-icon': true, closable: true })
    expect(inst.data.classes).toContain('lh-alert--show-icon')
    expect(inst.data.classes).toContain('lh-alert--closable')
    expect(inst.data.iconName).toBe('info')
  })

  it('progress: percentage=100 联动文字与 success 状态', () => {
    const options = factoryFor('lh-progress')()
    const inst = mount(options)
    patchProps(inst, options, { percentage: 100 })
    expect(inst.data.text).toBe('100%')
    expect(inst.data.classes).toContain('lh-progress--success')
    expect(inst.data.barStyle).toContain('width: 100%;')
  })

  it('progress: kebab 键 stroke-width 驱动轨道高度内联', () => {
    const options = factoryFor('lh-progress')()
    const inst = mount(options)
    patchProps(inst, options, { 'stroke-width': 12 })
    expect(inst.data.barHeight).toBe(12)
  })

  it('spinner: size 驱动内联直径与 ring 描边', () => {
    const options = factoryFor('lh-spinner')()
    const inst = mount(options)
    patchProps(inst, options, { size: 'large' })
    expect(inst.data.rootStyle).toContain('width: 32px;')
    expect(inst.data.ringBorderWidth).toBe(3)
  })

  it('skeleton: rows 联动行宽序列', () => {
    const options = factoryFor('lh-skeleton')()
    const inst = mount(options, { loading: true })
    patchProps(inst, options, { rows: 5 })
    expect((inst.data.widths as string[])).toHaveLength(5)
    expect((inst.data.widths as string[])[4]).toBe('60%')
    expect(inst.data.avatarClasses).toContain('lh-skeleton-item--circle')
  })

  it('skeleton-item: variant 联动变体类', () => {
    const options = factoryFor('lh-skeleton-item')()
    const inst = mount(options)
    patchProps(inst, options, { variant: 'rect' })
    expect(inst.data.classes).toContain('lh-skeleton-item--rect')
  })

  it('descriptions: items 联动行结构与 flex 基数', () => {
    const options = factoryFor('lh-descriptions')()
    const inst = mount(options, {
      items: [
        { label: 'A', value: '1' },
        { label: 'B', value: '2', span: 2 },
      ],
    })
    const rows = inst.data.rows as { cells: { span: number }[]; filler: number }[]
    expect(rows).toHaveLength(1)
    expect(rows[0].cells).toHaveLength(2)
    expect(inst.data.labelBasis).toBe(`${100 / 6}%`)
  })

  it('timeline: mode 切换驱动容器修饰类', () => {
    const options = factoryFor('lh-timeline')()
    const inst = mount(options)
    expect(inst.data.classes).toEqual(['lh-timeline'])
    patchProps(inst, options, { mode: 'alternate' })
    expect(inst.data.classes).toContain('lh-timeline--alternate')
  })

  it('timeline-item: type / hollow 联动节点类', () => {
    const options = factoryFor('lh-timeline-item')()
    const inst = mount(options, { type: 'danger', hollow: true })
    expect(inst.data.classes).toContain('lh-timeline__item--danger')
    expect(inst.data.classes).toContain('lh-timeline__item--hollow')
  })
})

describe('timeline relations 父子联动（模拟框架调度）', () => {
  it('alternate 模式：linked 后交替侧与末项下发到子节点', () => {
    const parentOptions = factoryFor('lh-timeline')()
    const parent = mount(parentOptions, { mode: 'alternate' })

    // 三个子节点实例（方法已在 mount 时以实例为 this 绑定）
    const items = [0, 1, 2].map(() => mount(factoryFor('lh-timeline-item')()))
    parent.relationNodes['../lh-timeline-item/lh-timeline-item'] = items

    // 模拟框架在子节点 link 时调用父节点 relations 回调
    const relation = parentOptions.relations?.['../lh-timeline-item/lh-timeline-item'] as
      | { linked?: (this: FakeInstance) => void }
      | undefined
    expect(relation?.linked, 'timeline 应声明 child relations').toBeDefined()
    relation!.linked!.call(parent)

    // 位置下发后子节点 data.position 与派生 classes 同步
    expect(items[0].data.position).toMatchObject({ side: 'left', isLast: false })
    expect(items[1].data.position).toMatchObject({ side: 'right' })
    expect(items[2].data.position).toMatchObject({ isLast: true })
    expect(items[2].data.classes).toContain('lh-timeline__item--last')
    expect(items[1].data.classes).toContain('lh-timeline__item--right')
  })

  it('left 模式：全部子项靠左', () => {
    const parentOptions = factoryFor('lh-timeline')()
    const parent = mount(parentOptions, { mode: 'left' })
    const items = [0, 1].map(() => mount(factoryFor('lh-timeline-item')()))
    parent.relationNodes['../lh-timeline-item/lh-timeline-item'] = items
    const relation = parentOptions.relations?.['../lh-timeline-item/lh-timeline-item'] as {
      linked?: (this: FakeInstance) => void
    }
    relation!.linked!.call(parent)
    expect(items[0].data.position).toMatchObject({ side: 'left' })
    expect(items[1].data.position).toMatchObject({ side: 'left' })
  })

  it('unlinked 后重算（末项标记迁移）', () => {
    const parentOptions = factoryFor('lh-timeline')()
    const parent = mount(parentOptions)
    const items = [0, 1].map(() => mount(factoryFor('lh-timeline-item')()))
    parent.relationNodes['../lh-timeline-item/lh-timeline-item'] = items
    const relation = parentOptions.relations?.['../lh-timeline-item/lh-timeline-item'] as {
      linked?: (this: FakeInstance) => void
      unlinked?: (this: FakeInstance) => void
    }
    relation!.linked!.call(parent)
    expect(items[1].data.position).toMatchObject({ isLast: true })

    // 移除末项后重算：第一项晋升为末项
    parent.relationNodes['../lh-timeline-item/lh-timeline-item'] = [items[0]]
    relation!.unlinked!.call(parent)
    expect(items[0].data.position).toMatchObject({ isLast: true })
    expect(items[0].data.classes).toContain('lh-timeline__item--last')
  })
})

describe('事件产出', () => {
  it('alert onClose: 内置隐藏 + close 事件', () => {
    const options = factoryFor('lh-alert')()
    const inst = mount(options, { closable: true })
    const onClose = options.methods?.onClose as (this: FakeInstance) => unknown
    expect(typeof onClose).toBe('function')
    onClose.call(inst)
    expect(inst.data.visible).toBe(false)
    expect(inst.events.map((e) => e.name)).toContain('close')
  })
})
