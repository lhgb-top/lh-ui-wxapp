/**
 * lh-menu logic 逻辑层单测
 *
 * 从 tests/components.spec.ts 按组件拆分（测试深度重构 Track B）；
 * 只测各组件 logic.ts 纯函数（share core 契约的端侧包装），断言保持原样。
 */
import { describe, expect, it } from 'vitest'

import {
  getMenuClasses,
  toggleMenuOpeneds,
  LH_MENU_DEFAULTS,
} from '../../src/components/lh-menu/logic'

describe('lh-menu logic', () => {
  it('容器修饰（mode / collapse，share 真源）', () => {
    expect(getMenuClasses({ ...LH_MENU_DEFAULTS, mode: 'horizontal' })).toContain('lh-menu--horizontal')
    expect(getMenuClasses({ ...LH_MENU_DEFAULTS, collapse: true })).toContain('lh-menu--collapse')
  })

  it('展开列表切换与 uniqueOpened 互斥', () => {
    expect(toggleMenuOpeneds(['a'], 'b', false)).toEqual(['a', 'b'])
    expect(toggleMenuOpeneds(['a'], 'b', true)).toEqual(['b'])
    expect(toggleMenuOpeneds(['a'], 'a', false)).toEqual([])
  })
})