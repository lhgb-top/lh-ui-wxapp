/**
 * group 语义三组件（M-w13）的 logic 层契约测试
 *
 * 覆盖：组壳类名、share core 真源的集合切换 / 单选判定、relations 同步协议的
 * 纯函数部分。relations 的组件树联动（linked/unlinked/toggle 下发）依赖微信
 * 基础库运行时，属 runtime-smoke / 真机验证范围，本文件只测纯逻辑。
 */
import { describe, expect, it } from 'vitest'
import {
  getCheckboxGroupClasses,
  isValueInGroup,
  toggleGroupValue,
} from '../../src/components/lh-checkbox-group/logic'
import {
  getRadioGroupClasses,
  isGroupValueSelected,
} from '../../src/components/lh-radio-group/logic'
import { getMenuItemGroupClasses } from '../../src/components/lh-menu-item-group/logic'
import { getCheckboxClasses } from '../../src/components/lh-checkbox/logic'
import { getRadioClasses } from '../../src/components/lh-radio/logic'

describe('lh-checkbox-group logic', () => {
  it('组壳类名恒为 lh-checkbox-group', () => {
    expect(getCheckboxGroupClasses()).toEqual(['lh-checkbox-group'])
  })

  it('toggleGroupValue 不可变更新（真源 share core，Object.is 判定）', () => {
    const base = ['ink', 'blank']
    const added = toggleGroupValue(base, 'seal', true)
    expect(added).toEqual(['ink', 'blank', 'seal'])
    expect(base).toEqual(['ink', 'blank']) // 原数组不变
    const removed = toggleGroupValue(added, 'ink', false)
    expect(removed).toEqual(['blank', 'seal'])
    // 移除再添加落到尾部（不可变追加语义）；重复 true 切换不产生重复项（顺序可能重排）
    expect(toggleGroupValue(removed, 'ink', true)).toEqual(['blank', 'seal', 'ink'])
    expect(new Set(toggleGroupValue(added, 'ink', true))).toEqual(new Set(added))
  })

  it('isValueInGroup 判定（含 NaN / undefined 等边界）', () => {
    const values = ['ink', NaN, 0]
    expect(isValueInGroup(values, 'ink')).toBe(true)
    expect(isValueInGroup(values, NaN)).toBe(true) // Object.is 语义
    expect(isValueInGroup(values, 0)).toBe(true)
    expect(isValueInGroup(values, 'seal')).toBe(false)
    expect(isValueInGroup(values, undefined)).toBe(false)
  })
})

describe('lh-radio-group logic', () => {
  it('组壳类名恒为 lh-radio-group', () => {
    expect(getRadioGroupClasses()).toEqual(['lh-radio-group'])
  })

  it('isGroupValueSelected 单选判定（Object.is 真源 share core）', () => {
    expect(isGroupValueSelected('ink', 'ink')).toBe(true)
    expect(isGroupValueSelected('ink', 'blank')).toBe(false)
    expect(isGroupValueSelected(undefined, undefined)).toBe(true)
    expect(isGroupValueSelected(NaN, NaN)).toBe(true)
  })
})

describe('lh-menu-item-group logic', () => {
  it('分组类名真源 share core（纯展示型）', () => {
    expect(getMenuItemGroupClasses()).toEqual(['lh-menu-item-group'])
  })
})

describe('checkbox / radio 的组态视图（M-w13 升级）', () => {
  it('checkbox 尺寸修饰类：非 medium 才输出', () => {
    expect(getCheckboxClasses({
      value: undefined, label: '', disabled: false, checked: false,
      indeterminate: false, size: 'medium',
    })).toEqual(['lh-checkbox'])
    expect(getCheckboxClasses({
      value: undefined, label: '', disabled: false, checked: false,
      indeterminate: false, size: 'small',
    })).toContain('lh-checkbox--small')
    expect(getCheckboxClasses({
      value: undefined, label: '', disabled: false, checked: false,
      indeterminate: false, size: 'large',
    })).toContain('lh-checkbox--large')
  })

  it('radio 尺寸修饰类：非 medium 才输出（选中判定用具体值避开 undefined 恒等选中）', () => {
    expect(getRadioClasses({
      value: 'ink', label: '', disabled: false, modelValue: 'other',
      type: 'primary', size: 'medium',
    })).toEqual(['lh-radio', 'lh-radio--primary'])
    expect(getRadioClasses({
      value: 'ink', label: '', disabled: false, modelValue: 'other',
      type: 'primary', size: 'large',
    })).toContain('lh-radio--large')
    expect(getRadioClasses({
      value: 'ink', label: '', disabled: false, modelValue: 'other',
      type: 'primary', size: 'small',
    })).toContain('lh-radio--small')
  })
})
