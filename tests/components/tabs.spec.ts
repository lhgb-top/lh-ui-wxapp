/**
 * lh-tabs logic 逻辑层单测
 *
 * 从 tests/components.spec.ts 按组件拆分（测试深度重构 Track B）；
 * 只测各组件 logic.ts 纯函数（share core 契约的端侧包装），断言保持原样。
 */
import { describe, expect, it } from 'vitest'

import {
  getTabHeadClasses,
  getTabsClasses,
  LH_TABS_DEFAULTS,
  resolveTabsActiveName,
} from '../../src/components/lh-tabs/logic'

describe('lh-tabs logic', () => {
  it('容器修饰（type / position，share 真源）', () => {
    expect(getTabsClasses({ ...LH_TABS_DEFAULTS, type: 'card' })).toContain('lh-tabs--card')
    expect(getTabsClasses({ ...LH_TABS_DEFAULTS, tabPosition: 'bottom' })).toContain('lh-tabs--bottom')
  })

  it('activeName 推导：modelValue 未命中取首个可用项（share 真源）', () => {
    const records = [
      { name: 'a', label: 'A', disabled: false },
      { name: 'b', label: 'B', disabled: false },
    ]
    expect(resolveTabsActiveName(records, 'b')).toBe('b')
    expect(resolveTabsActiveName(records, 'zzz')).toBe('a')
  })

  it('页签头类：active / disabled', () => {
    expect(getTabHeadClasses(true, false)).toContain('lh-tabs__tab--active')
    expect(getTabHeadClasses(false, true)).toContain('lh-tabs__tab--disabled')
  })
})