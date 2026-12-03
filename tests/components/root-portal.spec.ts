/**
 * lh-root-portal logic 逻辑层单测
 *
 * 从 tests/components.spec.ts 按组件拆分（测试深度重构 Track B）；
 * 只测各组件 logic.ts 纯函数（share core 契约的端侧包装），断言保持原样。
 */
import { describe, expect, it } from 'vitest'

import {
  compareVersion,
  getPortalStyle,
  LH_ROOT_PORTAL_MIN_VERSION,
} from '../../src/components/lh-root-portal/logic'

describe('lh-root-portal logic', () => {
  it('版本比较与 root-portal 支持判定（share 真源口径）', () => {
    expect(compareVersion('2.25.2', LH_ROOT_PORTAL_MIN_VERSION)).toBe(0)
    expect(compareVersion('2.25.1', LH_ROOT_PORTAL_MIN_VERSION)).toBe(-1)
    expect(compareVersion('2.26.0', LH_ROOT_PORTAL_MIN_VERSION)).toBe(1)
  })

  it('容器 style 含 fixed 与指针穿透', () => {
    expect(getPortalStyle(2025)).toContain('position: fixed;')
    expect(getPortalStyle(2025)).toContain('pointer-events: none;')
    expect(getPortalStyle(2025)).toContain('z-index: 2025;')
  })
})