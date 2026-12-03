/**
 * lh-switch logic 逻辑层单测
 *
 * 从 tests/components.spec.ts 按组件拆分（测试深度重构 Track B）；
 * 只测各组件 logic.ts 纯函数（share core 契约的端侧包装），断言保持原样。
 */
import { describe, expect, it } from 'vitest'
import { getSwitchClasses, getSwitchLabelText } from '../../src/components/lh-switch/logic'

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