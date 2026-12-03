/**
 * lh-statistic logic 逻辑层单测
 *
 * 从 tests/components.spec.ts 按组件拆分（测试深度重构 Track B）；
 * 只测各组件 logic.ts 纯函数（share core 契约的端侧包装），断言保持原样。
 */
import { describe, expect, it } from 'vitest'

import {
  getStatisticDisplayValue,
  LH_STATISTIC_DEFAULTS,
} from '../../src/components/lh-statistic/logic'

describe('lh-statistic logic', () => {
  it('精度与千位分隔（share formatStatisticValue 真源）', () => {
    expect(
      getStatisticDisplayValue({ ...LH_STATISTIC_DEFAULTS, value: 1234567.89, precision: 2 }),
    ).toBe('1,234,567.89')
    expect(
      getStatisticDisplayValue({ ...LH_STATISTIC_DEFAULTS, value: 1234567, precision: 0 }),
    ).toBe('1,234,567')
    expect(
      getStatisticDisplayValue({ ...LH_STATISTIC_DEFAULTS, value: 1234567, separator: '' }),
    ).toBe('1234567')
  })

  it('超大数字符串走字符串路径不丢精度', () => {
    expect(
      getStatisticDisplayValue({ ...LH_STATISTIC_DEFAULTS, value: '9007199254740993' }),
    ).toBe('9,007,199,254,740,993')
  })

  it('非数值原样返回字符串形态', () => {
    expect(
      getStatisticDisplayValue({ ...LH_STATISTIC_DEFAULTS, value: 'abc' }),
    ).toBe('abc')
  })
})