/**
 * lh-skeleton logic 逻辑层单测
 *
 * 从 tests/components.spec.ts 按组件拆分（测试深度重构 Track B）；
 * 只测各组件 logic.ts 纯函数（share core 契约的端侧包装），断言保持原样。
 */
import { describe, expect, it } from 'vitest'

import {
  getSkeletonAvatarClasses,
  getSkeletonClasses,
  getSkeletonRowClasses,
  getSkeletonWidths,
  LH_SKELETON_DEFAULTS,
} from '../../src/components/lh-skeleton/logic'

describe('lh-skeleton logic', () => {
  it('行宽序列末行缩短（share getSkeletonRowWidths 真源）', () => {
    expect(getSkeletonWidths(3)).toEqual(['100%', '100%', '60%'])
    expect(getSkeletonWidths(1)).toEqual(['100%'])
  })

  it('容器修饰、animated 行类与头像类', () => {
    expect(getSkeletonClasses({ ...LH_SKELETON_DEFAULTS, avatar: true })).toContain(
      'lh-skeleton--with-avatar',
    )
    expect(getSkeletonRowClasses({ ...LH_SKELETON_DEFAULTS })).toContain('lh-skeleton-item--text')
    const avatarClasses = getSkeletonAvatarClasses({ ...LH_SKELETON_DEFAULTS })
    expect(avatarClasses).toContain('lh-skeleton__avatar')
    expect(avatarClasses).toContain('lh-skeleton-item--circle')
  })
})