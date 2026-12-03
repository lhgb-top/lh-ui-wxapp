/**
 * lh-divider logic 逻辑层单测
 *
 * 从 tests/components.spec.ts 按组件拆分（测试深度重构 Track B）；
 * 只测各组件 logic.ts 纯函数（share core 契约的端侧包装），断言保持原样。
 */
import { describe, expect, it } from 'vitest'

import { getDividerClasses } from '../../src/components/lh-divider/logic'

describe('lh-divider logic', () => {
  it('text 驱动 hasContent（--with-text 与 label-position 修饰）', () => {
    const classes = getDividerClasses({
      direction: 'horizontal',
      dashed: false,
      labelPosition: 'center',
      borderStyle: '',
      text: '章节',
    })
    expect(classes).toContain('lh-divider--with-text')
    expect(classes).toContain('lh-divider--label-center')
  })

  it('无文案时不产出 with-text', () => {
    const classes = getDividerClasses({
      direction: 'horizontal',
      dashed: false,
      labelPosition: 'center',
      borderStyle: '',
      text: '',
    })
    expect(classes).not.toContain('lh-divider--with-text')
  })

  it('dashed / border-style 优先级（显式 border-style 覆盖 dashed）', () => {
    expect(
      getDividerClasses({
        direction: 'horizontal',
        dashed: true,
        labelPosition: 'center',
        borderStyle: '',
        text: '',
      }),
    ).toContain('lh-divider--dashed')
    expect(
      getDividerClasses({
        direction: 'horizontal',
        dashed: true,
        labelPosition: 'center',
        borderStyle: 'dotted',
        text: '',
      }),
    ).toContain('lh-divider--dotted')
  })

  it('垂直方向不产出 label 位置修饰', () => {
    const classes = getDividerClasses({
      direction: 'vertical',
      dashed: false,
      labelPosition: 'left',
      borderStyle: '',
      text: 'x',
    })
    expect(classes).toContain('lh-divider--vertical')
    expect(classes).not.toContain('lh-divider--label-left')
  })
})