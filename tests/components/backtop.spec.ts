/**
 * lh-backtop logic 逻辑层单测
 *
 * 从 tests/components.spec.ts 按组件拆分（测试深度重构 Track B）；
 * 只测各组件 logic.ts 纯函数（share core 契约的端侧包装），断言保持原样。
 */
import { describe, expect, it } from 'vitest'

import {
  getBackTopClasses,
  getBackTopStyle,
  isBackTopVisibleState,
  LH_BACKTOP_DEFAULTS,
} from '../../src/components/lh-backtop/logic'

describe('lh-backtop logic', () => {
  it('可见性判定（share 真源）', () => {
    expect(isBackTopVisibleState(300, 200)).toBe(true)
    expect(isBackTopVisibleState(100, 200)).toBe(false)
  })

  it('阶段类：enter / visible / leave 与 share fade 类对齐', () => {
    expect(getBackTopClasses(false, 'enter')).toContain('lh-backtop-fade-enter-from')
    expect(getBackTopClasses(true, 'visible')).toContain('lh-backtop--visible')
    expect(getBackTopClasses(false, 'leave')).toContain('lh-backtop-fade-leave-to')
    expect(getBackTopClasses(false, 'hidden')).not.toContain('lh-backtop--visible')
  })

  it('定位 style 含 right / bottom', () => {
    expect(getBackTopStyle(LH_BACKTOP_DEFAULTS)).toContain('right: 40px;')
  })
})