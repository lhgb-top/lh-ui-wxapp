/**
 * lh-slider logic 逻辑层单测
 *
 * 从 tests/components.spec.ts 按组件拆分（测试深度重构 Track B）；
 * 只测各组件 logic.ts 纯函数（share core 契约的端侧包装），断言保持原样。
 */
import { describe, expect, it } from 'vitest'

import {
  clampSliderValue,
  getSliderFillRange,
  getSliderPercents,
  LH_SLIDER_DEFAULTS,
} from '../../src/components/lh-slider/logic'

describe('lh-slider logic', () => {
  it('百分比：单值模式（share 真源）', () => {
    const props = { ...LH_SLIDER_DEFAULTS, modelValue: 30 } as never
    expect(getSliderPercents(props)).toEqual([30])
  })

  it('值钳制到 min/max', () => {
    const props = { ...LH_SLIDER_DEFAULTS } as never
    expect(clampSliderValue(150, props)).toBe(100)
    expect(clampSliderValue(-10, props)).toBe(0)
  })

  it('填充区间：单值从 0 起', () => {
    const props = { ...LH_SLIDER_DEFAULTS, modelValue: 40 } as never
    expect(getSliderFillRange(props)).toEqual({ left: 0, width: 40 })
  })
})