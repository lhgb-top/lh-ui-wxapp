/**
 * lh-collapse-item logic 逻辑层单测
 *
 * 从 tests/components.spec.ts 按组件拆分（测试深度重构 Track B）；
 * 只测各组件 logic.ts 纯函数（share core 契约的端侧包装），断言保持原样。
 */
import { describe, expect, it } from 'vitest'

import {
  getCollapseItemClasses,
  getCollapseItemKey,
  LH_COLLAPSE_ITEM_DEFAULTS,
} from '../../src/components/lh-collapse-item/logic'

describe('lh-collapse-item logic', () => {
  it('项类名（share getCollapseItemClassNames 真源）：active / disabled 修饰', () => {
    expect(getCollapseItemClasses(false, false)).toEqual(['lh-collapse__item'])
    expect(getCollapseItemClasses(true, false)).toEqual([
      'lh-collapse__item',
      'lh-collapse__item--active',
    ])
    expect(getCollapseItemClasses(false, true)).toEqual([
      'lh-collapse__item',
      'lh-collapse__item--disabled',
    ])
  })

  it('有效键：name 优先，回退 relations 序号', () => {
    expect(getCollapseItemKey('custom', 2)).toBe('custom')
    expect(getCollapseItemKey(7, 2)).toBe(7)
    expect(getCollapseItemKey(undefined, 2)).toBe('2')
    expect(getCollapseItemKey('', 3)).toBe('3')
    expect(LH_COLLAPSE_ITEM_DEFAULTS.name).toBe(undefined)
  })
})