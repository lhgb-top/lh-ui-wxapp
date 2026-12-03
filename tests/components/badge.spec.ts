/**
 * lh-badge logic 逻辑层单测
 *
 * 从 tests/components.spec.ts 按组件拆分（测试深度重构 Track B）；
 * 只测各组件 logic.ts 纯函数（share core 契约的端侧包装），断言保持原样。
 */
import { describe, expect, it } from 'vitest'

import { getBadgeClasses, getBadgeDisplayValue, isBadgeHidden } from '../../src/components/lh-badge/logic'

describe('lh-badge logic', () => {
  it('数字超 max 封顶为 max+', () => {
    expect(getBadgeDisplayValue({ value: 120, max: 99, content: '' } as never)).toBe('99+')
    expect(getBadgeDisplayValue({ value: 5, max: 99, content: '' } as never)).toBe('5')
  })

  it('content 优先于 value', () => {
    expect(getBadgeDisplayValue({ value: 5, max: 99, content: '新' } as never)).toBe('新')
  })

  it('数值 0 默认隐藏，showZero 放行', () => {
    expect(isBadgeHidden({ value: 0, hidden: false, showZero: false, isDot: false } as never)).toBe(true)
    expect(isBadgeHidden({ value: 0, hidden: false, showZero: true, isDot: false } as never)).toBe(false)
    expect(isBadgeHidden({ value: 3, hidden: false, showZero: false, isDot: false } as never)).toBe(false)
  })

  it('class 挂 type 与 dot 修饰', () => {
    const classes = getBadgeClasses({
      type: 'warning',
      value: '',
      size: '',
      max: 99,
      isDot: true,
      hidden: false,
      showZero: false,
      content: '',
    })
    expect(classes).toContain('lh-badge--warning')
    expect(classes).toContain('lh-badge--dot')
  })
})