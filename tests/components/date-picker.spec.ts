/**
 * lh-date-picker logic 逻辑层单测
 *
 * 从 tests/components.spec.ts 按组件拆分（测试深度重构 Track B）；
 * 只测各组件 logic.ts 纯函数（share core 契约的端侧包装），断言保持原样。
 */
import { describe, expect, it } from 'vitest'

import {
  buildDatePickerDayCells,
  buildDatePickerPanelTitle,
  getDatePickerClasses,
  getDatePickerDisplayText,
  getDatePickerPlaceholder,
  getInitialViewMode,
  LH_DATE_PICKER_DEFAULTS,
} from '../../src/components/lh-date-picker/logic'

describe('lh-date-picker logic', () => {
  it('容器类（share getDatePickerClassNames 真源）', () => {
    expect(getDatePickerClasses(LH_DATE_PICKER_DEFAULTS, false)).toContain('lh-date-picker')
    expect(
      getDatePickerClasses({ ...LH_DATE_PICKER_DEFAULTS, disabled: true }, false),
    ).toContain('lh-date-picker--disabled')
  })

  it('展示文案走 share formatDate 真源', () => {
    const props = { ...LH_DATE_PICKER_DEFAULTS }
    expect(getDatePickerDisplayText({ ...props, modelValue: new Date(2026, 10, 5) })).toBe(
      '2026-11-05',
    )
  })

  it('月份模式文案不走 format', () => {
    const props = { ...LH_DATE_PICKER_DEFAULTS, mode: 'month' as const }
    expect(getDatePickerDisplayText({ ...props, modelValue: new Date(2026, 2, 15) })).toBe(
      '2026年 3月',
    )
  })

  it('占位文案：未传时按 format 生成（分隔符保留）', () => {
    expect(getDatePickerPlaceholder(LH_DATE_PICKER_DEFAULTS)).toBe('年-月-日')
  })

  it('日历网格：6 行填充 + 今天标记（share generateCalendarDays 真源）', () => {
    const today = new Date(2026, 10, 5)
    const cells = buildDatePickerDayCells(LH_DATE_PICKER_DEFAULTS, {
      currentYear: 2026,
      currentMonth: 10,
      viewMode: 'date',
      tempSelection: null,
      today,
    })
    expect(cells.length % 7).toBe(0)
    expect(cells.filter((c) => c.isCurrentMonth)).toHaveLength(30)
  })

  it('面板标题：日期 / 月份 / 年份三视图', () => {
    const state = {
      currentYear: 2026,
      currentMonth: 10,
      viewMode: 'date' as const,
      tempSelection: null,
      today: new Date(),
    }
    expect(buildDatePickerPanelTitle(state)).toBe('2026年 11月')
    expect(buildDatePickerPanelTitle({ ...state, viewMode: 'month' })).toBe('2026年')
    expect(buildDatePickerPanelTitle({ ...state, viewMode: 'year' })).toBe('2016 - 2027')
  })

  it('初始视图按 mode 落到对应网格', () => {
    expect(getInitialViewMode('month')).toBe('month')
    expect(getInitialViewMode('year')).toBe('year')
    expect(getInitialViewMode('datetime')).toBe('date')
  })
})