/**
 * lh-checkbox / lh-radio 逻辑层单测
 *
 * 从 tests/components.spec.ts 按组件拆分（测试深度重构 Track B）；
 * 只测各组件 logic.ts 纯函数（share core 契约的端侧包装），断言保持原样。
 */
import { describe, expect, it } from 'vitest'
import {
  getCheckboxClasses,
  isValueChecked,
  LH_CHECKBOX_DEFAULTS,
  toggleValues,
} from '../../src/components/lh-checkbox/logic'
import { getRadioClasses, isRadioSelected } from '../../src/components/lh-radio/logic'

describe('lh-checkbox / lh-radio logic', () => {
  it('选中集合判定与切换（share 真源）', () => {
    expect(isValueChecked(['a', 'b'], 'a')).toBe(true)
    expect(isValueChecked(['a', 'b'], 'c')).toBe(false)
    expect(toggleValues(['a'], 'b', true)).toEqual(['a', 'b'])
    expect(toggleValues(['a', 'b'], 'a', false)).toEqual(['b'])
  })

  it('radio 选中走 Object.is（modelValue 等于 value）', () => {
    expect(
      isRadioSelected({ value: 'b', label: '', disabled: false, modelValue: 'b', type: 'primary', size: 'medium' }),
    ).toBe(true)
    expect(
      isRadioSelected({ value: 'b', label: '', disabled: false, modelValue: 'a', type: 'primary', size: 'medium' }),
    ).toBe(false)
    const classes = getRadioClasses({
      value: 'b',
      label: '',
      disabled: false,
      modelValue: 'b',
      type: 'primary',
      size: 'medium',
    })
    expect(classes).toContain('lh-radio--checked')
  })

  it('checkbox 类名：size / checked / disabled 修饰（BEM 收口）', () => {
    const base = { ...LH_CHECKBOX_DEFAULTS }
    expect(getCheckboxClasses(base)).toEqual(['lh-checkbox'])
    expect(getCheckboxClasses({ ...base, size: 'small' })).toContain('lh-checkbox--small')
    expect(getCheckboxClasses({ ...base, size: 'large' })).toContain('lh-checkbox--large')
    expect(getCheckboxClasses({ ...base, checked: true })).toContain('lh-checkbox--checked')
    expect(getCheckboxClasses({ ...base, disabled: true })).toContain('lh-checkbox--disabled')
  })
})

describe('lh-checkbox 半选（M-w11 批次四）', () => {
  it('--indeterminate 修饰类优先于 --checked', () => {
    expect(getCheckboxClasses({ ...LH_CHECKBOX_DEFAULTS, indeterminate: true })).toEqual([
      'lh-checkbox',
      'lh-checkbox--indeterminate',
    ])
    expect(
      getCheckboxClasses({ ...LH_CHECKBOX_DEFAULTS, checked: true, indeterminate: true }),
    ).toEqual(['lh-checkbox', 'lh-checkbox--indeterminate', 'lh-checkbox--checked'])
    expect(getCheckboxClasses({ ...LH_CHECKBOX_DEFAULTS, checked: true })).toEqual([
      'lh-checkbox',
      'lh-checkbox--checked',
    ])
  })
})