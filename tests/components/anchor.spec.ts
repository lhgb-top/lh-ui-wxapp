/**
 * lh-anchor logic 逻辑层单测
 *
 * 从 tests/components.spec.ts 按组件拆分（测试深度重构 Track B）；
 * 只测各组件 logic.ts 纯函数（share core 契约的端侧包装），断言保持原样。
 */
import { describe, expect, it } from 'vitest'

import {
  getAnchorClasses,
  getAnchorIds,
  getAnchorLinkClasses,
  getFlatAnchorItems,
  resolveActiveAnchorId,
} from '../../src/components/lh-anchor/logic'

describe('lh-anchor logic', () => {
  it('扁平化与 id 收集（share 真源，含层级）', () => {
    const items = [{ id: 'a', title: 'A', children: [{ id: 'a1', title: 'A1' }] }]
    const flat = getFlatAnchorItems(items)
    expect(flat.map((i) => i.id)).toEqual(['a', 'a1'])
    expect(flat[1].level).toBe(1)
    expect(getAnchorIds(items)).toEqual(['a', 'a1'])
  })

  it('激活判定：最后一个 offset <= currentTop 的锚点（share 真源）', () => {
    expect(resolveActiveAnchorId(['a', 'b'], [0, 100], 100)).toBe('b')
    expect(resolveActiveAnchorId(['a', 'b'], [0, 100], 50)).toBe('a')
    expect(resolveActiveAnchorId([], [], 100)).toBe('')
  })

  it('容器与链接类（方向 / active / level）', () => {
    expect(getAnchorClasses('vertical')).toContain('lh-anchor')
    expect(getAnchorLinkClasses(true, 1)).toContain('lh-anchor__link--active')
  })
})