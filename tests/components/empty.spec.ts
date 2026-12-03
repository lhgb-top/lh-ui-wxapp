/**
 * lh-empty logic 逻辑层单测
 *
 * 从 tests/components.spec.ts 按组件拆分（测试深度重构 Track B）；
 * 只测各组件 logic.ts 纯函数（share core 契约的端侧包装），断言保持原样。
 */
import { describe, expect, it } from 'vitest'

import { getEmptyClasses } from '../../src/components/lh-empty/logic'

describe('lh-empty logic', () => {
  it('自定义 image 挂 --custom-image', () => {
    expect(getEmptyClasses({ description: '', image: 'https://a.b/x.png' })).toContain(
      'lh-empty--custom-image',
    )
    expect(getEmptyClasses({ description: '', image: '' })).toEqual(['lh-empty'])
  })
})