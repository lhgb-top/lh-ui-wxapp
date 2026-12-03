/**
 * lh-time-picker logic 逻辑层单测
 *
 * 从 tests/components.spec.ts 按组件拆分（测试深度重构 Track B）；
 * 只测各组件 logic.ts 纯函数（share core 契约的端侧包装），断言保持原样。
 */
import { describe, expect, it } from 'vitest'

import {
  buildConfirmValue,
  buildHourColumn,
  getTimePickerClasses,
  getTimePickerDisplayText,
  LH_TIME_PICKER_DEFAULTS,
  showSecondColumn,
} from '../../src/components/lh-time-picker/logic'

describe('lh-time-picker logic', () => {
  it('容器类（share getTimePickerClassNames 真源）', () => {
    expect(getTimePickerClasses(LH_TIME_PICKER_DEFAULTS, false)).toContain('lh-time-picker')
    expect(
      getTimePickerClasses({ ...LH_TIME_PICKER_DEFAULTS, disabled: true }, false),
    ).toContain('lh-time-picker--disabled')
  })

  it('展示文案走 share formatTime 真源', () => {
    const props = { ...LH_TIME_PICKER_DEFAULTS }
    expect(getTimePickerDisplayText(9, 30, 0, props)).toBe('09:30:00')
    expect(getTimePickerDisplayText(9, 30, 0, { ...props, format: 'HH:mm' })).toBe('09:30')
  })

  it('秒列仅 format 含 ss 时渲染', () => {
    expect(showSecondColumn(LH_TIME_PICKER_DEFAULTS)).toBe(true)
    expect(
      showSecondColumn({ ...LH_TIME_PICKER_DEFAULTS, format: 'HH:mm' }),
    ).toBe(false)
  })

  it('小时列范围过滤（start/end 与 0~23 求交集）', () => {
    const props = { ...LH_TIME_PICKER_DEFAULTS, start: 9, end: 12 }
    const column = buildHourColumn(props, 10)
    expect(column.map((c) => c.value)).toEqual([9, 10, 11, 12])
    expect(column.find((c) => c.value === 10)?.classes).toContain(
      'lh-time-picker-panel__column-item--active',
    )
  })

  it('确认值：校验合法性后基日取 modelValue', () => {
    const base = new Date(2026, 0, 1, 0, 0, 0)
    const props = { ...LH_TIME_PICKER_DEFAULTS, modelValue: base }
    const value = buildConfirmValue(props, 9, 30, 0)
    expect(value?.getHours()).toBe(9)
    expect(value?.getFullYear()).toBe(2026)
    expect(buildConfirmValue(props, 99, 0, 0)).toBe(null)
  })
})