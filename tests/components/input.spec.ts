/**
 * lh-input logic 逻辑层单测
 *
 * 从 tests/components.spec.ts 按组件拆分（测试深度重构 Track B）；
 * 只测各组件 logic.ts 纯函数（share core 契约的端侧包装），断言保持原样。
 */
import { describe, expect, it } from 'vitest'
import {
  getLabelClasses,
  getWrapperClasses,
  getWordCountText,
  shouldShowLimit,
} from '../../src/components/lh-input/logic'

describe('lh-input logic', () => {
  it('float label 浮起：聚焦或有值（share isInputLabelFloating 真源）', () => {
    expect(
      getLabelClasses({ value: '', focused: true, labelPosition: 'float' }),
    ).toContain('lh-input__label--float')
    expect(
      getLabelClasses({ value: 'abc', focused: false, labelPosition: 'float' }),
    ).toContain('lh-input__label--float')
    expect(
      getLabelClasses({ value: '', focused: false, labelPosition: 'float' }),
    ).not.toContain('lh-input__label--float')
  })

  it('静态位置不浮动', () => {
    expect(
      getLabelClasses({ value: 'abc', focused: true, labelPosition: 'top' }),
    ).not.toContain('lh-input__label--float')
  })

  it('wrapper 修饰：has-label / has-value / label 位置', () => {
    const classes = getWrapperClasses({ value: 'x', label: '名' } as never)
    expect(classes).toContain('lh-input')
    expect(classes).toContain('lh-input__wrapper--has-label')
    expect(classes).toContain('lh-input__wrapper--has-value')
  })

  it('字数统计与展示开关', () => {
    expect(getWordCountText({ value: 'abc', maxlength: 20 } as never)).toBe('3/20')
    expect(shouldShowLimit({ showWordLimit: false, maxlength: 20 } as never)).toBe(true)
    expect(shouldShowLimit({ showWordLimit: false, maxlength: undefined } as never)).toBe(false)
  })
})