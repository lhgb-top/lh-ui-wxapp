/**
 * lh-highlight 单测：端侧 logic 胶水 + Component 调度模拟
 *
 * 分段 / 命中计数 / 截断 / 类名 / 无障碍标签真源在 share core/highlight
 * （core 单测唯一一份在 share 仓）；这里测 wxapp 端的视图状态映射
 *（segments 序列、markClass / markStyle 透传、--plain 修饰、aria 标签）
 * 与 properties / observers / attached 调度。无事件、无内部态。
 */
import { describe, expect, it } from 'vitest'
import { createLhHighlightViewState } from '../../src/components/lh-highlight/logic'
import { createLhHighlightOptions } from '../../src/components/lh-highlight/lh-highlight'
import { LH_HIGHLIGHT_DEFAULTS } from '../../src/components/lh-highlight/types'
import type { WxComponentOptions, WxComponentInstance } from '../../src/types/wx'
import type { LhHighlightProps } from '../../src/components/lh-highlight/types'

const base: LhHighlightProps = { ...LH_HIGHLIGHT_DEFAULTS }

const longText = 'lh-ui 是一个跨端组件库家族，双血脉架构，八仓齐发，文档站十站齐备'

/** 模拟组件实例（行为对齐 runtime-smoke 的 FakeInstance） */
interface FakeInstance extends WxComponentInstance {
  events: Array<{ name: string; detail?: Record<string, unknown> }>
}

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
function patchProps(inst: FakeInstance, options: WxComponentOptions, patch: Record<string, unknown>) {
  Object.assign(inst.properties, patch)
  for (const [keyStr, handler] of Object.entries(options.observers ?? {})) {
    const keys = keyStr.split(',').map((k) => k.trim())
    if (Object.keys(patch).some((k) => keys.includes(k))) {
      ;(handler as (...a: unknown[]) => unknown).apply(inst, [])
    }
  }
}

describe('lh-highlight logic（视图状态映射）', () => {
  it('默认值与 LH_HIGHLIGHT_DEFAULTS 一致', () => {
    expect(LH_HIGHLIGHT_DEFAULTS.caseSensitive).toBe(false)
  })

  it('无关键词：整段纯文本 + --plain 修饰', () => {
    const view = createLhHighlightViewState({ ...base, content: longText })
    expect(view.segments).toHaveLength(1)
    expect(view.segments[0]).toMatchObject({ text: longText, hit: false, markClass: '', markStyle: '' })
    expect(view.classes).toEqual(['lh-highlight', 'lh-highlight--plain'])
  })

  it('空内容：分段为空数组 + --plain 修饰', () => {
    const view = createLhHighlightViewState({ ...base, content: '' })
    expect(view.segments).toEqual([])
    expect(view.classes).toContain('lh-highlight--plain')
    expect(view.ariaLabel).toBe('')
  })

  it('大小写归一（默认）：命中段保留原文大小写', () => {
    const view = createLhHighlightViewState({
      ...base,
      content: 'LH-UI 是跨端组件库',
      keywords: ['lh-ui'],
    })
    expect(view.segments).toEqual([
      { key: 'seg-0', text: 'LH-UI', hit: true, markClass: 'lh-highlight__mark', markStyle: '' },
      { key: 'seg-1', text: ' 是跨端组件库', hit: false, markClass: '', markStyle: '' },
    ])
    expect(view.classes).toEqual(['lh-highlight'])
  })

  it('case-sensitive：大小写敏感时不命中', () => {
    const view = createLhHighlightViewState({
      ...base,
      content: 'LH-UI 是跨端组件库',
      keywords: ['lh-ui'],
      caseSensitive: true,
    })
    expect(view.segments).toHaveLength(1)
    expect(view.segments[0].hit).toBe(false)
    expect(view.classes).toContain('lh-highlight--plain')
  })

  it('多关键词最长匹配：lh-ui 优先于 lh（按长度降序）', () => {
    const view = createLhHighlightViewState({
      ...base,
      content: 'lh-ui 与 lh 家族',
      keywords: ['lh', 'lh-ui'],
    })
    const texts = view.segments.filter((s) => s.hit).map((s) => s.text)
    expect(texts).toEqual(['lh-ui', 'lh'])
  })

  it('keywords 单字符串形态：与数组形态等价', () => {
    const array = createLhHighlightViewState({ ...base, content: longText, keywords: ['组件库'] })
    const string = createLhHighlightViewState({ ...base, content: longText, keywords: '组件库' })
    expect(string.segments).toEqual(array.segments)
  })

  it('无命中：保持 --plain 修饰 + 原文单段', () => {
    const view = createLhHighlightViewState({
      ...base,
      content: longText,
      keywords: ['不存在的关键词'],
    })
    expect(view.segments).toHaveLength(1)
    expect(view.segments[0].hit).toBe(false)
    expect(view.classes).toEqual(['lh-highlight', 'lh-highlight--plain'])
  })

  it('highlight-class / highlight-style 透传到命中段', () => {
    const view = createLhHighlightViewState({
      ...base,
      content: 'lh-ui 组件库',
      keywords: ['lh-ui'],
      highlightClass: 'custom-mark',
      highlightStyle: 'color: #B87800;',
    })
    expect(view.segments[0]).toMatchObject({
      hit: true,
      markClass: 'lh-highlight__mark custom-mark',
      markStyle: 'color: #B87800;',
    })
    // 普通段不沾自定义类名 / 样式
    expect(view.segments[1]).toMatchObject({ hit: false, markClass: '', markStyle: '' })
  })

  it('max-length 截断：超出补省略号，截断后关键词仍参与分段', () => {
    const view = createLhHighlightViewState({
      ...base,
      content: '搜索关键词高亮展示',
      keywords: ['关键词'],
      maxLength: 6,
    })
    expect(view.segments).toEqual([
      { key: 'seg-0', text: '搜索', hit: false, markClass: '', markStyle: '' },
      { key: 'seg-1', text: '关键词', hit: true, markClass: 'lh-highlight__mark', markStyle: '' },
      { key: 'seg-2', text: '高…', hit: false, markClass: '', markStyle: '' },
    ])
  })

  it('aria 标签：自定义优先 / 展示内容摘要兜底', () => {
    const custom = createLhHighlightViewState({
      ...base,
      content: longText,
      keywords: ['lh-ui'],
      highlightLabel: '高亮文本',
    })
    expect(custom.ariaLabel).toBe('高亮文本')
    const fallback = createLhHighlightViewState({ ...base, content: longText })
    expect(fallback.ariaLabel).toBe(longText.slice(0, 40))
    // 截断场景：摘要对齐展示内容（截断后的原文）
    const truncated = createLhHighlightViewState({
      ...base,
      content: longText,
      maxLength: 10,
    })
    expect(truncated.ariaLabel).toBe('lh-ui 是一个跨…')
  })

  it('segment key 稳定唯一（供 wx:key 绑定）', () => {
    const view = createLhHighlightViewState({
      ...base,
      content: 'a b a b',
      keywords: ['a', 'b'],
    })
    const keys = view.segments.map((s) => s.key)
    expect(new Set(keys).size).toBe(keys.length)
    expect(keys).toEqual(view.segments.map((s, i) => `seg-${i}`))
  })
})

describe('lh-highlight Component 调度模拟', () => {
  it('properties 默认值与契约一致', () => {
    const props = createLhHighlightOptions().properties as Record<string, { value?: unknown }>
    expect(props.content?.value).toBe('')
    expect(props.keywords?.value).toEqual([])
    expect(props['case-sensitive']?.value).toBe(false)
    expect(props['highlight-class']?.value).toBe('')
    expect(props['highlight-style']?.value).toBe('')
    expect(props['max-length']?.value).toBe(null)
    expect(props['highlight-label']?.value).toBe('')
  })

  it('attached 产出首屏视图数据', () => {
    const inst = mount(createLhHighlightOptions(), { content: longText, keywords: ['组件库'] })
    const data = inst.data as Record<string, unknown>
    expect((data.classes as string[]).length).toBeGreaterThan(0)
    expect(Array.isArray(data.segments)).toBe(true)
    expect((data.segments as Array<{ hit: boolean }>).some((s) => s.hit)).toBe(true)
    expect(typeof data.ariaLabel).toBe('string')
  })

  it('observers 联动：keywords 变化重算分段', () => {
    const options = createLhHighlightOptions()
    const inst = mount(options, { content: longText, keywords: [] })
    expect((inst.data as { classes: string[] }).classes).toContain('lh-highlight--plain')
    patchProps(inst, options, { keywords: ['lh-ui', '组件库'] })
    const data = inst.data as { segments: Array<{ hit: boolean }>; classes: string[] }
    expect(data.segments.filter((s) => s.hit)).toHaveLength(2)
    expect(data.classes).toEqual(['lh-highlight'])
  })

  it('observers 联动：max-length 截断重算', () => {
    const options = createLhHighlightOptions()
    const inst = mount(options, { content: longText, keywords: ['lh-ui'] })
    patchProps(inst, options, { 'max-length': 10 })
    const data = inst.data as { segments: Array<{ text: string }> }
    expect(data.segments[0].text).toBe('lh-ui')
    expect(data.segments[data.segments.length - 1].text.includes('…')).toBe(true)
  })

  it('observers 联动：case-sensitive 大小写敏感切换', () => {
    const options = createLhHighlightOptions()
    const inst = mount(options, { content: 'LH-UI 组件库', keywords: ['lh-ui'] })
    expect((inst.data as { segments: Array<{ hit: boolean }> }).segments[0].hit).toBe(true)
    patchProps(inst, options, { 'case-sensitive': true })
    const data = inst.data as { segments: Array<{ hit: boolean }>; classes: string[] }
    expect(data.segments.every((s) => !s.hit)).toBe(true)
    expect(data.classes).toContain('lh-highlight--plain')
  })

  it('observers 联动：highlight-class / highlight-style 透传', () => {
    const options = createLhHighlightOptions()
    const inst = mount(options, { content: longText, keywords: ['lh-ui'] })
    patchProps(inst, options, { 'highlight-class': 'my-mark', 'highlight-style': 'font-weight: 700;' })
    const data = inst.data as { segments: Array<{ markClass: string; markStyle: string }> }
    const hit = data.segments.find((s) => s.markClass !== '')
    expect(hit?.markClass).toBe('lh-highlight__mark my-mark')
    expect(hit?.markStyle).toBe('font-weight: 700;')
  })

  it('无事件产出（组件不抛 highlight 事件）', () => {
    const options = createLhHighlightOptions()
    const inst = mount(options, { content: longText, keywords: ['lh-ui'] })
    expect(inst.events).toEqual([])
  })
})
