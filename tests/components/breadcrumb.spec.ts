/**
 * lh-breadcrumb logic 逻辑层单测
 *
 * 从 tests/components.spec.ts 按组件拆分（测试深度重构 Track B）；
 * 只测各组件 logic.ts 纯函数（share core 契约的端侧包装），断言保持原样。
 */
import { describe, expect, it } from 'vitest'

import {
  buildBreadcrumbItemPositions,
} from '../../src/components/lh-breadcrumb/logic'

import {
  getBreadcrumbItemClasses,
  LH_BREADCRUMB_ITEM_POSITION_DEFAULTS,
} from '../../src/components/lh-breadcrumb-item/logic'

describe('lh-breadcrumb logic', () => {
  it('展开/折叠位置参数（share 折叠真源）', () => {
    const positions = buildBreadcrumbItemPositions(5, 3, '/')
    // maxItems=3 时中间项折叠，省略号渲染于隐藏项前
    expect(positions.some((p) => p.isHidden)).toBe(true)
    expect(positions.some((p) => p.ellipsisBefore)).toBe(true)
    expect(positions[4].isLast).toBe(true)
    expect(positions.every((p) => p.separator === '/')).toBe(true)
  })

  it('不折叠时全显', () => {
    const positions = buildBreadcrumbItemPositions(3, 0, '/')
    expect(positions.every((p) => !p.isHidden && !p.ellipsisBefore)).toBe(true)
  })

  it('item 类名（last / link，share 真源）', () => {
    expect(
      getBreadcrumbItemClasses({ to: '/a' }, { ...LH_BREADCRUMB_ITEM_POSITION_DEFAULTS, isLast: false }),
    ).toContain('lh-breadcrumb__item--link')
    expect(
      getBreadcrumbItemClasses({ to: '' }, { ...LH_BREADCRUMB_ITEM_POSITION_DEFAULTS, isLast: true }),
    ).toContain('lh-breadcrumb__item--last')
  })
})