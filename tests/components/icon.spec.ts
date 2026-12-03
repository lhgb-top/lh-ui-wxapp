/**
 * lh-icon logic 逻辑层单测
 *
 * 从 tests/components.spec.ts 按组件拆分（测试深度重构 Track B）；
 * 只测各组件 logic.ts 纯函数（share core 契约的端侧包装），断言保持原样。
 */
import { describe, expect, it } from 'vitest'
import { getIconClasses, getIconStyle } from '../../src/components/lh-icon/logic'

describe('lh-icon logic', () => {
  it('尺寸数值补 px、颜色走 style', () => {
    expect(getIconStyle({ name: 'check', size: 24, color: undefined }).fontSize).toBe('24px')
    expect(getIconStyle({ name: 'check', size: undefined, color: '#f00' }).color).toBe('#f00')
  })

  it('图标 class 走 iconfont 语义类', () => {
    expect(getIconClasses({ name: 'check', size: undefined, color: undefined })).toEqual([
      'lh-iconfont--check',
    ])
  })
})