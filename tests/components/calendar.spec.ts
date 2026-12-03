/**
 * lh-calendar logic 逻辑层单测
 *
 * 从 tests/components.spec.ts 按组件拆分（测试深度重构 Track B）；
 * 只测各组件 logic.ts 纯函数（share core 契约的端侧包装），断言保持原样。
 */
import { describe, expect, it } from 'vitest'

import {
  buildCalendarPanels,
  computeSelection,
  getCalendarClasses,
  getSelectionText,
  LH_CALENDAR_DEFAULTS,
  normalizeCalendarDate,
} from '../../src/components/lh-calendar/logic'

import type { LhCalendarProps } from '../../src/components/lh-calendar/logic'

describe('lh-calendar logic', () => {
  it('容器类：input 模式追加 --input（share 真源）', () => {
    expect(getCalendarClasses('panel')).toEqual(['lh-calendar'])
    expect(getCalendarClasses('input')).toContain('lh-calendar--input')
  })

  it('面板网格：整周分行 + 月份标题（share generateCalendarDays 真源）', () => {
    const panels = buildCalendarPanels(LH_CALENDAR_DEFAULTS, 2026, 10, new Date(2026, 10, 5))
    expect(panels).toHaveLength(1)
    expect(panels[0].title).toBe('2026年 11月')
    // 2026-11-01 恰为周日、当月 30 天：生成器按整周补齐（5 行 × 7 = 35 格）
    const cells = panels[0].rows.flat()
    expect(cells.length % 7).toBe(0)
    expect(panels[0].rows.every((row) => row.length === 7)).toBe(true)
    expect(cells.filter((c) => c.isCurrentMonth)).toHaveLength(30)
  })

  it('range 范围约束：区间外日期禁用（share isCalendarDateDisabled 真源）', () => {
    const props = {
      ...LH_CALENDAR_DEFAULTS,
      range: [new Date(2026, 10, 3), new Date(2026, 10, 10)] as [Date, Date],
    }
    const panels = buildCalendarPanels(props, 2026, 10, new Date(2026, 10, 5))
    const all = panels[0].rows.flat()
    expect(all.find((c) => c.day === 5 && c.month === 10)?.disabled).toBe(false)
    expect(all.find((c) => c.day === 1 && c.month === 10)?.disabled).toBe(true)
  })

  it('单选选中（share isCalendarSelected 真源）', () => {
    const props = {
      ...LH_CALENDAR_DEFAULTS,
      modelValue: new Date(2026, 10, 5),
    }
    const panels = buildCalendarPanels(props, 2026, 10, new Date(2026, 10, 5))
    const all = panels[0].rows.flat()
    expect(all.find((c) => c.day === 5 && c.month === 10)?.selected).toBe(true)
    expect(all.filter((c) => c.selected)).toHaveLength(1)
  })

  it('range 选中区间内高亮（share isCalendarInSpan 真源）', () => {
    const props: LhCalendarProps = {
      ...LH_CALENDAR_DEFAULTS,
      selection: 'range',
      modelValue: [new Date(2026, 10, 3), new Date(2026, 10, 8)],
    }
    const panels = buildCalendarPanels(props, 2026, 10, new Date(2026, 10, 5))
    const all = panels[0].rows.flat()
    expect(all.find((c) => c.day === 5 && c.month === 10)?.inRange).toBe(true)
    expect(all.find((c) => c.day === 5 && c.month === 10)?.selected).toBe(false)
    expect(all.find((c) => c.day === 10 && c.month === 10)?.inRange).toBe(false)
  })

  it('computeSelection：单选 / range 两次点击 / multiple toggle', () => {
    const date = new Date(2026, 10, 5)
    const single = computeSelection(LH_CALENDAR_DEFAULTS, date, null)
    expect(single?.value).toEqual(date)

    const rangeProps: LhCalendarProps = { ...LH_CALENDAR_DEFAULTS, selection: 'range' }
    expect(computeSelection(rangeProps, date, null)?.firstPick).toEqual(date)
    const second = computeSelection(rangeProps, new Date(2026, 10, 1), date)
    expect(second?.value).toEqual([new Date(2026, 10, 1), new Date(2026, 10, 5)])

    const multiProps: LhCalendarProps = { ...LH_CALENDAR_DEFAULTS, selection: 'multiple' }
    const first = computeSelection(multiProps, date, null)
    const toggled = computeSelection(
      { ...multiProps, modelValue: first?.value as Date[] },
      date,
      null,
    )
    expect(toggled?.value).toEqual([])
  })

  it('禁用日期点击不产出新值', () => {
    const props: LhCalendarProps = {
      ...LH_CALENDAR_DEFAULTS,
      range: [new Date(2026, 10, 3), new Date(2026, 10, 10)] as [Date, Date],
    }
    expect(computeSelection(props, new Date(2026, 10, 1), null)).toBe(null)
  })

  it('选中态文案：单选 yyyy-MM-dd，range 起止拼接', () => {
    expect(getSelectionText({ ...LH_CALENDAR_DEFAULTS, modelValue: new Date(2026, 10, 5) })).toBe(
      '2026-11-05',
    )
    expect(
      getSelectionText({
        ...LH_CALENDAR_DEFAULTS,
        selection: 'range',
        modelValue: [new Date(2026, 10, 1), new Date(2026, 10, 5)],
      }),
    ).toBe('2026-11-01 至 2026-11-05')
  })

  it('受控值容错解析（E-8）：Date / 时间戳 / yyyy-MM-dd 字符串', () => {
    const date = new Date(2026, 10, 5)
    expect(normalizeCalendarDate(date)).toEqual(date)
    expect(normalizeCalendarDate(date.getTime())).toEqual(date)
    expect(normalizeCalendarDate('2026-11-05')).toEqual(date)
    const withTime = normalizeCalendarDate('2026-11-05 08:30')
    expect(withTime?.getHours()).toBe(8)
    expect(withTime?.getMinutes()).toBe(30)
    expect(withTime?.getDate()).toBe(5)
  })

  it('受控值容错解析（E-8）：非法形态判否', () => {
    expect(normalizeCalendarDate('not-a-date')).toBe(null)
    expect(normalizeCalendarDate('2026/11/05')).toBe(null)
    expect(normalizeCalendarDate(new Date('invalid'))).toBe(null)
    expect(normalizeCalendarDate(null)).toBe(null)
    expect(normalizeCalendarDate(undefined)).toBe(null)
  })

  it('序列化受控值回归（E-8）：字符串 / 时间戳值仍产出选中态与回显文案', () => {
    // wxml 数据绑定会把 Date 序列化——旧口径 instanceof 判否导致选中态 / 文案静默失效
    expect(getSelectionText({ ...LH_CALENDAR_DEFAULTS, modelValue: '2026-11-05' })).toBe(
      '2026-11-05',
    )
    // 时间戳取本地时区的当日零点，断言与 Date 形态一致
    expect(
      getSelectionText({ ...LH_CALENDAR_DEFAULTS, modelValue: new Date(2026, 10, 5).getTime() }),
    ).toBe('2026-11-05')
    const panels = buildCalendarPanels(
      { ...LH_CALENDAR_DEFAULTS, modelValue: '2026-11-05' },
      2026,
      10,
      new Date(2026, 10, 5),
    )
    const selectedCells = panels[0].rows.flat().filter((c) => c.selected)
    expect(selectedCells).toHaveLength(1)
  })
})