/**
 * lh-virtual-list logic 逻辑层单测
 *
 * 从 tests/components.spec.ts 按组件拆分（测试深度重构 Track B）；
 * 只测各组件 logic.ts 纯函数（share core 契约的端侧包装），断言保持原样。
 */
import { describe, expect, it } from 'vitest'

import {
  buildVirtualListView,
  getItemText,
  getVirtualListClasses,
  getViewportFallback,
  LH_VIRTUAL_LIST_DEFAULTS,
} from '../../src/components/lh-virtual-list/logic'

describe('lh-virtual-list logic', () => {
  it('容器类（share getVirtualListClassNames 真源）', () => {
    expect(getVirtualListClasses()).toEqual(['lh-virtual-list'])
  })

  it('定高开窗（share computeRange 真源）+ 项文案回退', () => {
    const props = {
      ...LH_VIRTUAL_LIST_DEFAULTS,
      data: Array.from({ length: 100 }, (_, i) => ({ text: '项 ' + i })),
    }
    const view = buildVirtualListView(props, 200, 300)
    expect(view.range.totalHeight).toBe(100 * 40)
    expect(view.items.length).toBeLessThan(100)
    expect(view.items.length).toBeGreaterThan(0)
    expect(view.items[0].text).toBe('项 ' + view.range.start)
    expect(view.phantomStyle).toContain('height: 4000px;')
    expect(view.windowStyle).toContain('translateY(')
  })

  it('项文案：text 字段优先，回退 String(item)', () => {
    expect(getItemText({ text: 'a' })).toBe('a')
    expect(getItemText('裸字符串')).toBe('裸字符串')
    expect(getItemText(42)).toBe('42')
    expect(getItemText(null)).toBe('')
  })

  it('容器高度：数字补 px，字符串原样', () => {
    const numeric = buildVirtualListView(
      { ...LH_VIRTUAL_LIST_DEFAULTS, data: [], height: 240 },
      0,
      240,
    )
    expect(numeric.containerStyle).toContain('height: 240px;')
    const textual = buildVirtualListView(
      { ...LH_VIRTUAL_LIST_DEFAULTS, data: [], height: '50vh' },
      0,
      240,
    )
    expect(textual.containerStyle).toContain('height: 50vh;')
  })

  it('视口兜底：数值 height 先行，字符串 / 非正值待度量', () => {
    expect(getViewportFallback({ ...LH_VIRTUAL_LIST_DEFAULTS, height: 300 })).toBe(300)
    expect(getViewportFallback({ ...LH_VIRTUAL_LIST_DEFAULTS, height: '50vh' })).toBe(0)
    expect(getViewportFallback({ ...LH_VIRTUAL_LIST_DEFAULTS, height: 0 })).toBe(0)
  })

  it('退化窗口回归（E-1）：0 视口仅渲染 overscan*2 项，接入兜底后窗口正确', () => {
    const props = {
      ...LH_VIRTUAL_LIST_DEFAULTS,
      height: 300,
      data: Array.from({ length: 100 }, (_, i) => ({ text: '项 ' + i })),
    }
    // 未接入兜底的旧路径：computeRange 的 0 视口退化窗口（列表下半部空白）
    const degenerate = buildVirtualListView(props, 0, 0)
    expect(degenerate.items.length).toBe(2 * 2)
    // 组件层口径：attached 先回退数值 height（300 / 40 = 8 可见 + 4 过扫描）
    const fallback = buildVirtualListView(props, 0, getViewportFallback(props))
    expect(fallback.items.length).toBe(8 + 2 * 2)
  })
})