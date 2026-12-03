/**
 * lh-segmented logic 逻辑层单测
 *
 * 从 tests/components.spec.ts 按组件拆分（测试深度重构 Track B）；
 * 只测各组件 logic.ts 纯函数（share core 契约的端侧包装），断言保持原样。
 */
import { describe, expect, it } from 'vitest'

import {
  getSegmentedItemClasses,
  getSegmentedOptions,
  isSegmentedAllDisabled,
  LH_SEGMENTED_DEFAULTS,
} from '../../src/components/lh-segmented/logic'

describe('lh-segmented logic', () => {
  it('选项归一（share 真源）：裸字符串 label/value 同值', () => {
    const options = getSegmentedOptions(['a', 'b'] as never)
    expect(options[0].label).toBe('a')
    expect(options[0].value).toBe('a')
  })

  it('整体禁用：全部选项禁用或 disabled', () => {
    const props = { ...LH_SEGMENTED_DEFAULTS, disabled: true }
    expect(isSegmentedAllDisabled(props)).toBe(true)
  })

  it('选项 class：选中 / 禁用修饰', () => {
    const item = { label: 'a', value: 'a', disabled: true }
    const classes = getSegmentedItemClasses(item, true)
    expect(classes).toContain('lh-segmented__item--selected')
    expect(classes).toContain('lh-segmented__item--disabled')
  })
})