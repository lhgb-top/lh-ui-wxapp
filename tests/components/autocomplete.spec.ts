/**
 * lh-autocomplete logic 逻辑层单测
 *
 * 从 tests/components.spec.ts 按组件拆分（测试深度重构 Track B）；
 * 只测各组件 logic.ts 纯函数（share core 契约的端侧包装），断言保持原样。
 */
import { describe, expect, it } from 'vitest'

import {
  filterAutocompleteSuggestions,
  getAutocompleteClasses,
  getAutocompleteOptionClasses,
  getAutocompleteValue,
  LH_AUTOCOMPLETE_DEFAULTS,
} from '../../src/components/lh-autocomplete/logic'

describe('lh-autocomplete logic', () => {
  it('容器类：disabled / visible 修饰', () => {
    expect(getAutocompleteClasses({ ...LH_AUTOCOMPLETE_DEFAULTS }, false)).toEqual(
      ['lh-autocomplete'],
    )
    expect(
      getAutocompleteClasses({ ...LH_AUTOCOMPLETE_DEFAULTS, disabled: true }, true),
    ).toEqual(['lh-autocomplete', 'lh-autocomplete--disabled', 'lh-autocomplete--visible'])
  })

  it('建议过滤（share filterSuggestions 真源）：空查询返回全部 / 大小写不敏感 / trim', () => {
    const options = [
      { label: 'Apple', value: 'a' },
      { label: 'Banana', value: 'b' },
      { label: 'Cherry Pie', value: 'c' },
    ]
    const props = { ...LH_AUTOCOMPLETE_DEFAULTS }
    expect(filterAutocompleteSuggestions(options, '', props)).toHaveLength(3)
    expect(
      filterAutocompleteSuggestions(options, '  app ', props).map((o) => o.label),
    ).toEqual(['Apple'])
    // 关闭 trim：带空格的查询串不命中
    expect(
      filterAutocompleteSuggestions(options, ' app', { ...props, trim: false }),
    ).toHaveLength(0)
    expect(
      filterAutocompleteSuggestions(options, 'PIE', props).map((o) => o.label),
    ).toEqual(['Cherry Pie'])
  })

  it('选项提交值与类名（share getAutocompleteOptionValue 真源）', () => {
    expect(getAutocompleteValue({ label: '苹果', value: 'a' })).toBe('a')
    expect(getAutocompleteValue({ label: '苹果' })).toBe('苹果')
    expect(getAutocompleteOptionClasses({ label: 'a' }, true)).toEqual([
      'lh-autocomplete__option',
      'lh-autocomplete__option--selected',
    ])
    expect(
      getAutocompleteOptionClasses({ label: 'a', disabled: true }, false),
    ).toEqual(['lh-autocomplete__option', 'lh-autocomplete__option--disabled'])
  })
})