/**
 * lh-result logic 逻辑层单测
 *
 * 从 tests/components.spec.ts 按组件拆分（测试深度重构 Track B）；
 * 只测各组件 logic.ts 纯函数（share core 契约的端侧包装），断言保持原样。
 */
import { describe, expect, it } from 'vitest'

import {
  getResultClasses,
  getResultIcon,
  LH_RESULT_DEFAULTS,
} from '../../src/components/lh-result/logic'

describe('lh-result logic', () => {
  it('容器类（share getResultClassNames 真源）：基类 + 状态修饰', () => {
    expect(getResultClasses({ ...LH_RESULT_DEFAULTS, status: 'success' })).toEqual([
      'lh-result',
      'lh-result--success',
    ])
  })

  it('状态默认图标（share getResultIconName 真源）：显式 icon 优先，空串 = 无图标', () => {
    expect(getResultIcon({ ...LH_RESULT_DEFAULTS, status: 'success' })).toBe('check')
    expect(getResultIcon({ ...LH_RESULT_DEFAULTS, status: 'error' })).toBe('error')
    expect(getResultIcon({ ...LH_RESULT_DEFAULTS, status: 'warning' })).toBe('warning')
    expect(getResultIcon({ ...LH_RESULT_DEFAULTS, status: 'info' })).toBe('info')
    expect(getResultIcon({ ...LH_RESULT_DEFAULTS, status: 'info', icon: 'custom' })).toBe('custom')
    expect(getResultIcon({ ...LH_RESULT_DEFAULTS, status: 'info', icon: '' })).toBe('')
  })
})