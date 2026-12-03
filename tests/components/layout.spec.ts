/**
 * lh-layout logic 逻辑层单测
 *
 * 从 tests/components.spec.ts 按组件拆分（测试深度重构 Track B）；
 * 只测各组件 logic.ts 纯函数（share core 契约的端侧包装），断言保持原样。
 */
import { describe, expect, it } from 'vitest'

import { getLayoutClasses } from '../../src/components/lh-layout/logic'

describe('lh-layout logic', () => {
  it('方向类二选一', () => {
    expect(getLayoutClasses({ direction: 'horizontal' })).toEqual(['lh-layout', 'lh-layout--horizontal'])
    expect(getLayoutClasses({ direction: 'vertical' })).toEqual(['lh-layout', 'lh-layout--vertical'])
  })
})