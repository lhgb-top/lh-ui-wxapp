/**
 * lh-input / lh-tag / lh-switch / lh-dialog / lh-checkbox / lh-radio 逻辑层单测
 *
 * 只测各组件 logic.ts 纯函数（share core 契约的端侧包装）。
 */
import { describe, expect, it } from 'vitest'
import {
  getLabelClasses,
  getWrapperClasses,
  getWordCountText,
  shouldShowLimit,
} from '../src/components/lh-input/logic'
import { getTagClasses } from '../src/components/lh-tag/logic'
import { getSwitchClasses, getSwitchLabelText } from '../src/components/lh-switch/logic'
import { canDialogClose, getDialogClasses } from '../src/components/lh-dialog/logic'
import { isValueChecked, toggleValues } from '../src/components/lh-checkbox/logic'
import { getRadioClasses, isRadioSelected } from '../src/components/lh-radio/logic'
import { getIconClasses, getIconStyle } from '../src/components/lh-icon/logic'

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

describe('lh-tag logic', () => {
  it('type / 尺寸 / 修饰', () => {
    const classes = getTagClasses({
      type: 'success',
      size: 'small',
      closable: true,
      disabled: false,
      round: false,
      hit: false,
    })
    expect(classes.some((c) => c.startsWith('lh-tag'))).toBe(true)
  })
})

describe('lh-switch logic', () => {
  it('未选时取 inactiveText（getSwitchLabel 真源）', () => {
    expect(
      getSwitchLabelText({
        checked: false,
        disabled: false,
        loading: false,
        size: undefined,
        activeText: '开',
        inactiveText: '关',
      }),
    ).toBe('关')
  })

  it('选中后取 activeText', () => {
    expect(
      getSwitchLabelText({
        checked: true,
        disabled: false,
        loading: false,
        size: undefined,
        activeText: '开',
        inactiveText: '关',
      }),
    ).toBe('开')
  })

  it('类名含 lh-switch', () => {
    const classes = getSwitchClasses({
      checked: true,
      disabled: false,
      loading: false,
      size: undefined,
      activeText: '',
      inactiveText: '',
    })
    expect(classes.some((c) => c.startsWith('lh-switch'))).toBe(true)
  })
})

describe('lh-dialog logic', () => {
  it('canClose 走 share 契约（modalClick 由 closeOnClickModal 控制）', () => {
    const base = {
      visible: true,
      title: '',
      width: undefined,
      top: undefined,
      lockScroll: true,
      closeOnClickModal: true,
      closeOnPressEscape: true,
      position: 'center' as const,
      zIndex: undefined,
    }
    expect(canDialogClose(base, 'modalClick')).toBe(true)
    expect(canDialogClose({ ...base, closeOnClickModal: false }, 'modalClick')).toBe(false)
    // 小程序无 ESC 键，escape 原因恒按声明值返回（端上忽略）
    expect(canDialogClose(base, 'escape')).toBe(true)
  })

  it('类名含 lh-dialog', () => {
    const classes = getDialogClasses({
      visible: true,
      title: '',
      width: undefined,
      top: undefined,
      lockScroll: true,
      closeOnClickModal: true,
      closeOnPressEscape: true,
      position: 'center',
      zIndex: undefined,
    })
    expect(classes.some((c) => c.startsWith('lh-dialog'))).toBe(true)
  })
})

describe('lh-checkbox / lh-radio logic', () => {
  it('选中集合判定与切换（share 真源）', () => {
    expect(isValueChecked(['a', 'b'], 'a')).toBe(true)
    expect(isValueChecked(['a', 'b'], 'c')).toBe(false)
    expect(toggleValues(['a'], 'b', true)).toEqual(['a', 'b'])
    expect(toggleValues(['a', 'b'], 'a', false)).toEqual(['b'])
  })

  it('radio 选中走 Object.is（modelValue 等于 value）', () => {
    expect(
      isRadioSelected({ value: 'b', label: '', disabled: false, modelValue: 'b', type: 'primary' }),
    ).toBe(true)
    expect(
      isRadioSelected({ value: 'b', label: '', disabled: false, modelValue: 'a', type: 'primary' }),
    ).toBe(false)
    const classes = getRadioClasses({
      value: 'b',
      label: '',
      disabled: false,
      modelValue: 'b',
      type: 'primary',
    })
    expect(classes).toContain('lh-radio--checked')
  })
})

describe('lh-icon logic', () => {
  it('尺寸数值补 px、颜色走 style', () => {
    expect(getIconStyle({ name: 'check', size: 24, color: undefined }).fontSize).toBe('24px')
    expect(getIconStyle({ name: 'check', size: undefined, color: '#f00' }).color).toBe('#f00')
  })

  it('图标 class 走 iconfont 语义类', () => {
    expect(getIconClasses({ name: 'check', size: undefined, color: undefined })).toEqual([
      'lh-iconfont--check',
    ])
  })
})
