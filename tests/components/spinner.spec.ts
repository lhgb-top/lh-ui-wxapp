/**
 * lh-spinner logic 逻辑层单测
 *
 * 从 tests/components.spec.ts 按组件拆分（测试深度重构 Track B）；
 * 只测各组件 logic.ts 纯函数（share core 契约的端侧包装），断言保持原样。
 */
import { describe, expect, it } from 'vitest'

import {
  getSpinnerClasses,
  getSpinnerRingBorderWidth,
  getSpinnerRootStyle,
  getSpinnerSizePx,
  LH_SPINNER_DEFAULTS,
} from '../../src/components/lh-spinner/logic'

describe('lh-spinner logic', () => {
  it('尺寸类与直径映射（share LH_SPINNER_SIZE_PX 真源）', () => {
    expect(getSpinnerClasses({ ...LH_SPINNER_DEFAULTS })).toContain('lh-spinner--medium')
    expect(getSpinnerSizePx('large')).toBe(32)
    expect(getSpinnerSizePx('unknown')).toBe(24)
  })

  it('根节点内联 style 含直径；颜色可选', () => {
    expect(getSpinnerRootStyle({ ...LH_SPINNER_DEFAULTS })).toContain('width: 24px;')
    expect(getSpinnerRootStyle({ ...LH_SPINNER_DEFAULTS, color: '#f00' })).toContain('color: #f00;')
  })

  it('ring 描边宽度 ≈ 直径 10%，下限 2px', () => {
    expect(getSpinnerRingBorderWidth({ ...LH_SPINNER_DEFAULTS, size: 'large' })).toBe(3)
    expect(getSpinnerRingBorderWidth({ ...LH_SPINNER_DEFAULTS, size: 'mini' })).toBe(2)
  })
})