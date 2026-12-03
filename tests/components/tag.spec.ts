/**
 * lh-tag logic 逻辑层单测
 *
 * 从 tests/components.spec.ts 按组件拆分（测试深度重构 Track B）；
 * 只测各组件 logic.ts 纯函数（share core 契约的端侧包装），断言保持原样。
 */
import { describe, expect, it } from 'vitest'
import { getTagClasses } from '../../src/components/lh-tag/logic'

describe('lh-tag logic', () => {
  it('type / 尺寸 / 修饰', () => {
    const classes = getTagClasses({
      type: 'success',
      size: 'small',
      closable: true,
      disabled: false,
      round: false,
      hit: false,
    })
    expect(classes.some((c) => c.startsWith('lh-tag'))).toBe(true)
  })
})