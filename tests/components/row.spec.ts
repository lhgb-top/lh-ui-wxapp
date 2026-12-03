/**
 * lh-row / lh-col logic 逻辑层单测
 *
 * 从 tests/components.spec.ts 按组件拆分（测试深度重构 Track B）；
 * 只测各组件 logic.ts 纯函数（share core 契约的端侧包装），断言保持原样。
 */
import { describe, expect, it } from 'vitest'

import { getRowClasses } from '../../src/components/lh-row/logic'

import { getColClasses, getColStyleText } from '../../src/components/lh-col/logic'

describe('lh-row / lh-col logic', () => {
  it('row justify / align 映射独立类名', () => {
    expect(getRowClasses({ justify: 'center', align: 'top', wrap: true })).toEqual([
      'lh-row',
      'lh-row--center',
    ])
    expect(getRowClasses({ justify: 'start', align: 'middle', wrap: false })).toEqual([
      'lh-row',
      'lh-row--middle',
      'lh-row--nowrap',
    ])
    // align="center" 是 middle 的兼容别名
    expect(getRowClasses({ justify: 'start', align: 'center', wrap: true })).toContain('lh-row--middle')
  })

  it('col 类名与 grid-column 定位（span + offset）', () => {
    const classes = getColClasses({ span: 8, offset: 4, push: 0, pull: 0 })
    expect(classes).toContain('lh-col--8')
    expect(classes).toContain('lh-col--offset-4')
    expect(getColStyleText({ span: 8, offset: 4, push: 0, pull: 0 })).toContain('grid-column: 5 / span 8;')
    // 纯 span 走 auto-placement
    expect(getColStyleText({ span: 12, offset: 0, push: 0, pull: 0 })).toContain('grid-column: span 12;')
  })
})