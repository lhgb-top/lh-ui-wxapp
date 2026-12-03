/**
 * lh-pagination logic 逻辑层单测
 *
 * 从 tests/components.spec.ts 按组件拆分（测试深度重构 Track B）；
 * 只测各组件 logic.ts 纯函数（share core 契约的端侧包装），断言保持原样。
 */
import { describe, expect, it } from 'vitest'

import {
  clampPaginationPage,
  formatPaginationSize,
  formatPaginationTotal,
  getPaginationClasses,
  getPaginationPageCount,
  getPaginationRangeItems,
  getPaginationSizeIndex,
  LH_PAGINATION_DEFAULTS,
} from '../../src/components/lh-pagination/logic'

describe('lh-pagination logic', () => {
  it('总页数与页码区间（share 真源）', () => {
    const props = { ...LH_PAGINATION_DEFAULTS, total: 100, current: 5 }
    expect(getPaginationPageCount(props)).toBe(10)
    const range = getPaginationRangeItems(props)
    expect(range.some((r) => r.type === 'page' && r.page === 5)).toBe(true)
    expect(range.some((r) => r.type === 'ellipsis')).toBe(true)
  })

  it('文案通路（share locales 真源）：total 插值 / 条数选项', () => {
    // 默认 zh-CN 语言包：'共 {total} 条' / '{size} 条/页'
    expect(formatPaginationTotal(100)).toBe('共 100 条')
    expect(formatPaginationSize(20)).toBe('20 条/页')
  })

  it('page 尺寸不足一页时页码钳制', () => {
    expect(clampPaginationPage(99, { ...LH_PAGINATION_DEFAULTS, total: 30 })).toBe(3)
  })

  it('容器修饰：simple / disabled；sizeIndex 命中', () => {
    expect(getPaginationClasses({ ...LH_PAGINATION_DEFAULTS, simple: true })).toContain('lh-pagination--simple')
    expect(getPaginationClasses({ ...LH_PAGINATION_DEFAULTS, disabled: true })).toContain('lh-pagination--disabled')
    expect(
      getPaginationSizeIndex({ ...LH_PAGINATION_DEFAULTS, pageSizes: [10, 20], pageSize: 20 }),
    ).toBe(1)
  })
})