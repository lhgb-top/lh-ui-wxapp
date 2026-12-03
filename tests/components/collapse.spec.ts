/**
 * lh-collapse logic（容器） 逻辑层单测
 *
 * 从 tests/components.spec.ts 按组件拆分（测试深度重构 Track B）；
 * 只测各组件 logic.ts 纯函数（share core 契约的端侧包装），断言保持原样。
 */
import { describe, expect, it } from 'vitest'

import {
  getCollapseClasses,
  LH_COLLAPSE_DEFAULTS,
  normalizeCollapseKeys,
  toggleCollapseActive,
} from '../../src/components/lh-collapse/logic'

describe('lh-collapse logic（容器）', () => {
  it('容器类：基类 + 手风琴修饰', () => {
    expect(getCollapseClasses({ ...LH_COLLAPSE_DEFAULTS })).toEqual(['lh-collapse'])
    expect(
      getCollapseClasses({ ...LH_COLLAPSE_DEFAULTS, accordion: true }),
    ).toEqual(['lh-collapse', 'lh-collapse--accordion'])
  })

  it('激活键归一（share normalizeActiveKeys 真源）：单值 / 数组 / undefined', () => {
    expect(normalizeCollapseKeys('1')).toEqual(['1'])
    expect(normalizeCollapseKeys(['1', 2])).toEqual(['1', 2])
    expect(normalizeCollapseKeys(undefined)).toEqual([])
  })

  it('切换激活键（share toggleCollapseKey 真源）：常规增删 / 手风琴零开', () => {
    expect(toggleCollapseActive(['1'], '2', false)).toEqual(['1', '2'])
    expect(toggleCollapseActive(['1', '2'], '1', false)).toEqual(['2'])
    // 手风琴：再点收起（零开）
    expect(toggleCollapseActive(['1'], '1', true)).toEqual([])
    // 手风琴：换一个（只保留新值）
    expect(toggleCollapseActive(['1'], '2', true)).toEqual(['2'])
  })
})