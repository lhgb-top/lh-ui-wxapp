/**
 * lh-space logic 逻辑层单测
 *
 * 从 tests/components.spec.ts 按组件拆分（测试深度重构 Track B）；
 * 只测各组件 logic.ts 纯函数（share core 契约的端侧包装），断言保持原样。
 */
import { describe, expect, it } from 'vitest'

import { getSpaceClasses, getSpaceStyleText } from '../../src/components/lh-space/logic'

describe('lh-space logic', () => {
  it('预设档位产出修饰类', () => {
    const classes = getSpaceClasses({ direction: 'horizontal', size: 'small', wrap: true, alignment: 'start' })
    expect(classes).toContain('lh-space--horizontal')
    expect(classes).toContain('lh-space--wrap')
    expect(classes).toContain('lh-space--small')
  })

  it('数字间距不产出档位类，内联 gap 用 px', () => {
    const classes = getSpaceClasses({ direction: 'vertical', size: 12, wrap: false, alignment: 'start' })
    expect(classes).toContain('lh-space--vertical')
    expect(classes).not.toContain('lh-space--small')
    const style = getSpaceStyleText({ direction: 'vertical', size: 12, wrap: false, alignment: 'start' })
    expect(style).toContain('column-gap: 12px;')
    expect(style).toContain('row-gap: 12px;')
  })

  it('数组间距两轴分开', () => {
    const style = getSpaceStyleText({
      direction: 'horizontal',
      size: [8, 16],
      wrap: true,
      alignment: 'center',
    })
    expect(style).toContain('column-gap: 8px;')
    expect(style).toContain('row-gap: 16px;')
    expect(style).toContain('align-items: center;')
  })

  it('预设档位内联 gap 输出 spacing token', () => {
    const style = getSpaceStyleText({ direction: 'horizontal', size: 'large', wrap: false, alignment: 'start' })
    expect(style).toContain('var(--lh-spacing-xl, 24px)')
  })
})