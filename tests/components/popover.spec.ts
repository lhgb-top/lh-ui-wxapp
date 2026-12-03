/**
 * lh-popover logic 逻辑层单测
 *
 * 从 tests/components.spec.ts 按组件拆分（测试深度重构 Track B）；
 * 只测各组件 logic.ts 纯函数（share core 契约的端侧包装），断言保持原样。
 */
import { describe, expect, it } from 'vitest'

import {
  getPopoverClasses,
  getPopoverWidthText,
  LH_POPOVER_DEFAULTS,
} from '../../src/components/lh-popover/logic'

describe('lh-popover logic', () => {
  it('弹层类含方位与箭头修饰（share 真源）', () => {
    const classes = getPopoverClasses(LH_POPOVER_DEFAULTS, 'bottom-start')
    expect(classes.some((c) => c.startsWith('lh-popover__popper'))).toBe(true)
    expect(classes.some((c) => c.includes('--bottom-start'))).toBe(true)
  })

  it('宽度 style：数字转 px，未传为空串', () => {
    expect(getPopoverWidthText(200)).toContain('width: 200px;')
    expect(getPopoverWidthText(undefined)).toBe('')
  })

  it('无箭头时不含箭头修饰', () => {
    const classes = getPopoverClasses(
      { ...LH_POPOVER_DEFAULTS, arrow: false },
      'top',
    )
    expect(classes.some((c) => c.includes('--arrow'))).toBe(false)
  })
})