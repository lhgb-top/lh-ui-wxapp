/**
 * lh-tree logic 逻辑层单测
 *
 * 从 tests/components.spec.ts 按组件拆分（测试深度重构 Track B）；
 * 只测各组件 logic.ts 纯函数（share core 契约的端侧包装），断言保持原样。
 */
import { describe, expect, it } from 'vitest'

import {
  buildTreeNodes,
  buildVirtualStyles,
  clampViewportHeight,
  computeTreeRange,
  getTreeClasses,
  LH_TREE_DEFAULTS,
  toggleNodeCheck,
} from '../../src/components/lh-tree/logic'

describe('lh-tree logic', () => {
  const data = [
    {
      key: '1',
      label: '一级',
      children: [
        { key: '1-1', label: '二级 1' },
        { key: '1-2', label: '二级 2' },
      ],
    },
    { key: '2', label: '一级 2' },
  ]

  it('容器类含 checkbox 修饰（share 真源）', () => {
    expect(getTreeClasses({ ...LH_TREE_DEFAULTS, showCheckbox: true })).toContain(
      'lh-tree--checkbox',
    )
  })

  it('扁平渲染按 expandedKeys 展开（share flattenTree 真源）', () => {
    expect(buildTreeNodes(data, [], [], [], LH_TREE_DEFAULTS)).toHaveLength(2)
    const nodes = buildTreeNodes(data, ['1'], [], [], LH_TREE_DEFAULTS)
    expect(nodes).toHaveLength(4)
    expect(nodes[1].level).toBe(1)
    expect(nodes[1].indentStyle).toContain('padding-left: 26px;')
  })

  it('级联勾选：父节点随子树全选（share toggleCheckKeys 真源）', () => {
    const next = toggleNodeCheck(data, [], '1', false)
    expect(next).toEqual(expect.arrayContaining(['1', '1-1', '1-2']))
  })

  it('check-strictly：只切自身，无级联', () => {
    expect(toggleNodeCheck(data, [], '1', true)).toEqual(['1'])
  })

  it('虚拟化开窗（share computeRange 真源，固定行高 34px）', () => {
    const range = computeTreeRange(100, 300, 1000)
    expect(range.totalHeight).toBe(34000)
    expect(range.end).toBeGreaterThan(range.start)
  })

  it('视口净化（E-6）：非正值退化为最小窗口，不再走 0 视口退化', () => {
    expect(clampViewportHeight(300)).toBe(300)
    expect(clampViewportHeight(0)).toBe(1)
    expect(clampViewportHeight(Number.NaN)).toBe(1)
    expect(clampViewportHeight(-10)).toBe(1)
    // 净化前 0 视口只有 4 项窗口；净化后至少 1 可见 + 4 过扫描
    const clamped = computeTreeRange(0, 0, 1000)
    expect(clamped.end - clamped.start).toBe(1 + 2 * 2)
  })

  it('幽灵 / 偏移 style', () => {
    const { phantomStyle, offsetStyle } = buildVirtualStyles({ offsetY: 34, totalHeight: 3400 })
    expect(phantomStyle).toContain('height: 3400px;')
    expect(offsetStyle).toContain('translateY(34px);')
  })
})