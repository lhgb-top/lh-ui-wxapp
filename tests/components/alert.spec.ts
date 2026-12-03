/**
 * lh-alert logic 逻辑层单测
 *
 * 从 tests/components.spec.ts 按组件拆分（测试深度重构 Track B）；
 * 只测各组件 logic.ts 纯函数（share core 契约的端侧包装），断言保持原样。
 */
import { describe, expect, it } from 'vitest'

import {
  getAlertClasses,
  getAlertIcon,
  getAlertRoleName,
  LH_ALERT_DEFAULTS,
} from '../../src/components/lh-alert/logic'

describe('lh-alert logic', () => {
  it('语义类与角色映射', () => {
    expect(
      getAlertClasses({ ...LH_ALERT_DEFAULTS, type: 'success' }),
    ).toContain('lh-alert--success')
    expect(getAlertRoleName({ ...LH_ALERT_DEFAULTS, type: 'danger' })).toBe('alert')
    expect(getAlertRoleName({ ...LH_ALERT_DEFAULTS, type: 'info' })).toBe('status')
  })

  it('closable / showIcon / plain / withTitle 修饰', () => {
    const classes = getAlertClasses({
      ...LH_ALERT_DEFAULTS,
      closable: true,
      showIcon: true,
      plain: true,
      title: '提示',
    })
    expect(classes).toContain('lh-alert--closable')
    expect(classes).toContain('lh-alert--show-icon')
    expect(classes).toContain('lh-alert--plain')
    expect(classes).toContain('lh-alert--with-title')
  })

  it('图标名映射（info / check / warning / error）', () => {
    expect(getAlertIcon({ ...LH_ALERT_DEFAULTS, type: 'info' })).toBe('info')
    expect(getAlertIcon({ ...LH_ALERT_DEFAULTS, type: 'success' })).toBe('check')
    expect(getAlertIcon({ ...LH_ALERT_DEFAULTS, type: 'danger' })).toBe('error')
  })
})