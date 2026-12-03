/**
 * lh-steps logic 逻辑层单测
 *
 * 从 tests/components.spec.ts 按组件拆分（测试深度重构 Track B）；
 * 只测各组件 logic.ts 纯函数（share core 契约的端侧包装），断言保持原样。
 */
import { describe, expect, it } from 'vitest'

import {
  getStepDisplayText,
  getStepItemStatus,
  getStepsLineLast,
  LH_STEPS_DEFAULTS,
} from '../../src/components/lh-steps/logic'

describe('lh-steps logic', () => {
  it('状态推导（share 真源）：current 前 finish / 当前 process / 后 wait', () => {
    const props = { ...LH_STEPS_DEFAULTS, current: 1 }
    expect(getStepItemStatus(0, props)).toBe('finish')
    expect(getStepItemStatus(1, props)).toBe('process')
    expect(getStepItemStatus(2, props)).toBe('wait')
  })

  it('status 覆盖仅作用于当前项', () => {
    const props = { ...LH_STEPS_DEFAULTS, current: 1, status: 'error' as const }
    expect(getStepItemStatus(1, props)).toBe('error')
    expect(getStepItemStatus(0, props)).toBe('finish')
  })

  it('横向折行行末序号（offsetTop 相同即同行）', () => {
    expect(getStepsLineLast([0, 0, 10, 10])).toEqual([1, 3])
  })

  it('图标回退链：icon > finish ✓ / error ✕ > 序号', () => {
    expect(getStepDisplayText(2, 'finish', '')).toBe('✓')
    expect(getStepDisplayText(2, 'error', '')).toBe('✕')
    expect(getStepDisplayText(2, 'wait', '')).toBe('3')
    expect(getStepDisplayText(2, 'wait', '★')).toBe('★')
  })
})