/**
 * lh-tree-select logic 逻辑层单测
 *
 * 从 tests/components.spec.ts 按组件拆分（测试深度重构 Track B）；
 * 只测各组件 logic.ts 纯函数（share core 契约的端侧包装），断言保持原样。
 */
import { describe, expect, it } from 'vitest'

import {
  buildMaskStyle as buildTreeSelectMaskStyle,
  buildPopperStyle as buildTreeSelectPopperStyle,
  getInitialPopperStyle as getInitialTreeSelectPopperStyle,
  getSelectedKeys,
  getTreeSelectDisplayText,
  getTreeSelectPlaceholder,
  LH_TREE_SELECT_DEFAULTS,
} from '../../src/components/lh-tree-select/logic'

describe('lh-tree-select logic', () => {
  const data = [
    {
      key: '1',
      label: '一级',
      children: [{ key: '1-1', label: '二级' }],
    },
  ]

  it('值归一：单选长度 ≤ 1，多选即数组', () => {
    expect(getSelectedKeys('1-1')).toEqual(['1-1'])
    expect(getSelectedKeys(['1', '1-1'])).toEqual(['1', '1-1'])
    expect(getSelectedKeys(null)).toEqual([])
  })

  it('回显文案：label 以「、」拼接（share findTreeNode 真源）', () => {
    expect(getTreeSelectDisplayText(data, ['1', '1-1'])).toBe('一级、二级')
    expect(getTreeSelectDisplayText(data, 'unknown')).toBe('')
  })

  it('占位文案默认固定中文', () => {
    expect(getTreeSelectPlaceholder(LH_TREE_SELECT_DEFAULTS)).toBe('请选择')
    expect(
      getTreeSelectPlaceholder({ ...LH_TREE_SELECT_DEFAULTS, placeholder: '选节点' }),
    ).toBe('选节点')
  })

  it('弹层 style：宽度跟随触发器', () => {
    expect(getInitialTreeSelectPopperStyle()).toContain('visibility: hidden;')
    expect(buildTreeSelectPopperStyle(10, 20, 120, 2001)).toContain('width: 120px;')
    expect(buildTreeSelectMaskStyle(2000)).toContain('z-index: 2000;')
  })
})