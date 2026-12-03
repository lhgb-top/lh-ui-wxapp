/**
 * lh-progress logic 逻辑层单测
 *
 * 从 tests/components.spec.ts 按组件拆分（测试深度重构 Track B）；
 * 只测各组件 logic.ts 纯函数（share core 契约的端侧包装），断言保持原样。
 */
import { describe, expect, it } from 'vitest'

import {
  getClampedPercent,
  getProgressBarStyle,
  getProgressClasses,
  getProgressText,
  getResolvedStatus,
  LH_PROGRESS_DEFAULTS,
} from '../../src/components/lh-progress/logic'

describe('lh-progress logic', () => {
  it('百分比钳制与 100 自动 success', () => {
    expect(getClampedPercent({ ...LH_PROGRESS_DEFAULTS, percentage: 120 })).toBe(100)
    expect(getClampedPercent({ ...LH_PROGRESS_DEFAULTS, percentage: -10 })).toBe(0)
    expect(getResolvedStatus({ ...LH_PROGRESS_DEFAULTS, percentage: 100 })).toBe('success')
    expect(getResolvedStatus({ ...LH_PROGRESS_DEFAULTS, percentage: 50 })).toBe('normal')
  })

  it('端内降级：circle 恒按 line 出修饰类', () => {
    const classes = getProgressClasses({ ...LH_PROGRESS_DEFAULTS, type: 'circle' })
    expect(classes).toContain('lh-progress--line')
    expect(classes).not.toContain('lh-progress--circle')
  })

  it('文字取整；内联 style 含宽度与背景色', () => {
    expect(getProgressText({ ...LH_PROGRESS_DEFAULTS, percentage: 33.6 })).toBe('34%')
    const style = getProgressBarStyle({ ...LH_PROGRESS_DEFAULTS, percentage: 50 })
    expect(style).toContain('width: 50%;')
    expect(style).toContain('background-color:')
  })

  it('自定义颜色字符串优先于状态色', () => {
    const style = getProgressBarStyle({ ...LH_PROGRESS_DEFAULTS, percentage: 50, color: '#f00' })
    expect(style).toContain('#f00')
  })
})