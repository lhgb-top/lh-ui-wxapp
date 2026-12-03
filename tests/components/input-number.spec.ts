/**
 * lh-input-number logic 逻辑层单测
 *
 * 从 tests/components.spec.ts 按组件拆分（测试深度重构 Track B）；
 * 只测各组件 logic.ts 纯函数（share core 契约的端侧包装），断言保持原样。
 */
import { describe, expect, it } from 'vitest'

import {
  getInputNumberDisplay,
  LH_INPUT_NUMBER_DEFAULTS,
  parseInputNumberDraft,
  stepInputNumberValue,
} from '../../src/components/lh-input-number/logic'

describe('lh-input-number logic', () => {
  it('步进在 min/max 范围内（share 真源）', () => {
    const props = { ...LH_INPUT_NUMBER_DEFAULTS, min: 0, max: 10, step: 2 }
    expect(stepInputNumberValue(3, 'increment', props)).toBe(5)
    expect(stepInputNumberValue(9, 'increment', props)).toBe(10)
    expect(stepInputNumberValue(1, 'decrement', props)).toBe(0)
  })

  it('越界步进钳到边界', () => {
    const props = { ...LH_INPUT_NUMBER_DEFAULTS, min: 0, max: 10 }
    expect(stepInputNumberValue(11, 'increment', props)).toBe(10)
    expect(stepInputNumberValue(-1, 'decrement', props)).toBe(0)
  })

  it('显示值：草稿优先，空值走占位兜底', () => {
    expect(getInputNumberDisplay(null, '', '')).toBe('')
    expect(getInputNumberDisplay(1, 'draft', '')).toBe('draft')
  })

  it('草稿解析：非法输入回退当前值，合法输入钳范围', () => {
    const props = { ...LH_INPUT_NUMBER_DEFAULTS, min: 0, max: 10 }
    expect(parseInputNumberDraft('abc', 3, props)).toBe(3)
    expect(parseInputNumberDraft('42', null, props)).toBe(10)
    expect(parseInputNumberDraft('', 3, props)).toBe(null)
  })
})