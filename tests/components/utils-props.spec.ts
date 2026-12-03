/**
 * styleToString 序列化 逻辑层单测
 *
 * 从 tests/components.spec.ts 按组件拆分（测试深度重构 Track B）；
 * 只测各组件 logic.ts 纯函数（share core 契约的端侧包装），断言保持原样。
 */
import { describe, expect, it } from 'vitest'

import { styleToString } from '../../src/utils/props'

describe('styleToString 序列化', () => {
  it('camelCase 键序列化为 kebab-case CSS 属性', () => {
    expect(styleToString({ gridColumn: '5 / span 8', zIndex: '10' })).toBe(
      'grid-column: 5 / span 8; z-index: 10;',
    )
  })
})