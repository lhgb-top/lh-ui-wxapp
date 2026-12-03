/**
 * lh-rate logic 逻辑层单测
 *
 * 从 tests/components.spec.ts 按组件拆分（测试深度重构 Track B）；
 * 只测各组件 logic.ts 纯函数（share core 契约的端侧包装），断言保持原样。
 */
import { describe, expect, it } from 'vitest'

import {
  getRateScoreText,
  getStarFills,
  getRateValueFromTap,
  LH_RATE_DEFAULTS,
} from '../../src/components/lh-rate/logic'

describe('lh-rate logic', () => {
  it('星位填充：整星模式（share 真源）', () => {
    const fills = getStarFills({ ...LH_RATE_DEFAULTS, modelValue: 2 } as never)
    expect(fills).toHaveLength(5)
    expect(fills[0]).toBe('full')
    expect(fills[1]).toBe('full')
    expect(fills[2]).toBe('empty')
  })

  it('点选落位：点击索引 + 1（allow-half 端内降级整星）', () => {
    const props = { ...LH_RATE_DEFAULTS, allowHalf: true } as never
    expect(getRateValueFromTap(2, props)).toBe(3)
  })

  it('评分文案：score-template 的 {score} 占位', () => {
    const props = { ...LH_RATE_DEFAULTS, modelValue: 3, showScore: true } as never
    expect(getRateScoreText(props)).toContain('3')
  })
})