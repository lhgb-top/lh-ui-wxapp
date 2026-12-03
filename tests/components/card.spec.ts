/**
 * lh-card logic 逻辑层单测
 *
 * 从 tests/components.spec.ts 按组件拆分（测试深度重构 Track B）；
 * 只测各组件 logic.ts 纯函数（share core 契约的端侧包装），断言保持原样。
 */
import { describe, expect, it } from 'vitest'

import { getCardClasses } from '../../src/components/lh-card/logic'

describe('lh-card logic', () => {
  it('hover 档在小程序渲染为 always（无 hover 语义）', () => {
    expect(getCardClasses({ title: '', shadow: 'hover', clickable: false, loading: false })).toContain(
      'lh-card--shadow-always',
    )
    expect(getCardClasses({ title: '', shadow: 'never', clickable: false, loading: false })).toContain(
      'lh-card--shadow-never',
    )
  })

  it('clickable / loading 修饰类', () => {
    const classes = getCardClasses({ title: '', shadow: 'always', clickable: true, loading: true })
    expect(classes).toContain('lh-card--clickable')
    expect(classes).toContain('lh-card--loading')
  })
})