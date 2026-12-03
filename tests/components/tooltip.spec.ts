/**
 * lh-tooltip logic 逻辑层单测
 *
 * 从 tests/components.spec.ts 按组件拆分（测试深度重构 Track B）；
 * 只测各组件 logic.ts 纯函数（share core 契约的端侧包装），断言保持原样。
 */
import { describe, expect, it } from 'vitest'

import {
  getTooltipClasses,
  getTooltipTriggerStyle,
  LH_TOOLTIP_DEFAULTS,
} from '../../src/components/lh-tooltip/logic'

describe('lh-tooltip logic', () => {
  it('弹层类（share 真源：dark + 方位）', () => {
    const classes = getTooltipClasses(LH_TOOLTIP_DEFAULTS, 'top')
    expect(classes.some((c) => c.startsWith('lh-tooltip__popper'))).toBe(true)
    expect(classes.some((c) => c.includes('--dark'))).toBe(true)
  })

  it('触发器根 inline-block；maxWidth 数字转 px', () => {
    expect(getTooltipTriggerStyle(undefined)).toContain('display: inline-block;')
    expect(getTooltipTriggerStyle(200)).toContain('max-width: 200px;')
  })
})