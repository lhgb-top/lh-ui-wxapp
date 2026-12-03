/**
 * lh-transfer logic 逻辑层单测
 *
 * 从 tests/components.spec.ts 按组件拆分（测试深度重构 Track B）；
 * 只测各组件 logic.ts 纯函数（share core 契约的端侧包装），断言保持原样。
 */
import { describe, expect, it } from 'vitest'

import {
  buildTransferItemCells,
  filterItems,
  getCheckAllState,
  moveKeys,
  partitionItems,
  toggleCheckAll,
  toggleChecked,
} from '../../src/components/lh-transfer/logic'

describe('lh-transfer logic', () => {
  const data = [
    { key: '1', label: 'A' },
    { key: '2', label: 'B' },
    { key: '3', label: 'C', disabled: true },
  ]

  it('分区（share partitionTransferData 真源）', () => {
    const { left, right } = partitionItems(data, ['1'])
    expect(left.map((i) => i.key)).toEqual(['1'])
    expect(right.map((i) => i.key)).toEqual(['2', '3'])
  })

  it('勾选切换与全选（share 真源，跳过禁用项）', () => {
    expect(toggleChecked([], '1')).toEqual(['1'])
    expect(toggleChecked(['1'], '1')).toEqual([])
    expect(toggleCheckAll([], data)).toEqual(['1', '2'])
    expect(toggleCheckAll(['1', '2'], data)).toEqual([])
  })

  it('全选态（share 真源）', () => {
    expect(getCheckAllState([], data)).toBe('none')
    expect(getCheckAllState(['1', '2'], data)).toBe('all')
    expect(getCheckAllState(['1'], data)).toBe('some')
  })

  it('移动：left-to-right 收窄 sourceKeys（share 真源，禁用项不移动）', () => {
    // '3' 为禁用项：不可移动，也不应被清出源区
    expect(moveKeys(['1', '2', '3'], data, ['1', '3'], 'left-to-right')).toEqual(['2', '3'])
    expect(moveKeys(['2'], data, ['1'], 'right-to-left')).toEqual(['2', '1'])
  })

  it('搜索过滤（share 真源）', () => {
    expect(filterItems(data, 'a')).toHaveLength(1)
    expect(filterItems(data, '')).toHaveLength(3)
  })

  it('列表项渲染：label 回退 key + class 预计算', () => {
    const cells = buildTransferItemCells(data, ['1'], false)
    expect(cells[0].label).toBe('A')
    expect(cells[0].checked).toBe(true)
    expect(cells[2].classes).toContain('lh-transfer-panel__item--disabled')
  })
})