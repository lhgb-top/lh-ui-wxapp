/**
 * lh-skeleton-item logic 逻辑层单测
 *
 * 从 tests/components.spec.ts 按组件拆分（测试深度重构 Track B）；
 * 只测各组件 logic.ts 纯函数（share core 契约的端侧包装），断言保持原样。
 */
import { describe, expect, it } from 'vitest'

import {
  getSkeletonItemClasses,
  LH_SKELETON_ITEM_DEFAULTS,
} from '../../src/components/lh-skeleton-item/logic'

describe('lh-skeleton-item logic', () => {
  it('变体与动画修饰', () => {
    expect(
      getSkeletonItemClasses({ ...LH_SKELETON_ITEM_DEFAULTS, variant: 'rect' }),
    ).toContain('lh-skeleton-item--rect')
    expect(
      getSkeletonItemClasses({ ...LH_SKELETON_ITEM_DEFAULTS, animated: false }),
    ).not.toContain('lh-skeleton-item--animated')
  })
})