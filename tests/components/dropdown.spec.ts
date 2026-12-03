/**
 * lh-dropdown logic 逻辑层单测
 *
 * 从 tests/components.spec.ts 按组件拆分（测试深度重构 Track B）；
 * 只测各组件 logic.ts 纯函数（share core 契约的端侧包装），断言保持原样。
 */
import { describe, expect, it } from 'vitest'

import {
  buildMaskStyle,
  buildPopperStyle,
  getDropdownMenuClasses,
  getDropdownMenuStyleText,
  getDropdownTriggerClasses,
  getInitialPopperStyle,
} from '../../src/components/lh-dropdown/logic'

describe('lh-dropdown logic', () => {
  it('触发器类为块名本体；菜单类含方位修饰（share 真源）', () => {
    expect(getDropdownTriggerClasses('')).toEqual(['lh-dropdown'])
    expect(
      getDropdownMenuClasses('top-start', ''),
    ).toContain('lh-dropdown__menu')
  })

  it('菜单 maxHeight → overflow auto（share 真源）', () => {
    expect(getDropdownMenuStyleText(200)).toContain('max-height: 200')
    expect(getDropdownMenuStyleText(200)).toContain('overflow: auto')
  })

  it('弹层与遮罩 style 包含 fixed / z-index', () => {
    expect(buildPopperStyle(10, 20, 2025)).toContain('top: 10px;')
    expect(buildPopperStyle(10, 20, 2025)).toContain('z-index: 2025;')
    expect(getInitialPopperStyle()).toContain('visibility: hidden;')
    expect(buildMaskStyle(2024)).toContain('z-index: 2024;')
  })
})