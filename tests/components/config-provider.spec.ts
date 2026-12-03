/**
 * lh-config-provider logic 逻辑层单测
 *
 * 从 tests/components.spec.ts 按组件拆分（测试深度重构 Track B）；
 * 只测各组件 logic.ts 纯函数（share core 契约的端侧包装），断言保持原样。
 */
import { describe, expect, it } from 'vitest'

import {
  getLhConfigProviderClasses,
  LH_CONFIG_PROVIDER_DEFAULTS,
} from '../../src/components/lh-config-provider/logic'

describe('lh-config-provider logic', () => {
  it('dark 模式挂 .dark 类（暗色令牌沿 WXSS 级联）', () => {
    expect(getLhConfigProviderClasses('dark')).toEqual(['lh-config-provider', 'dark'])
  })

  it('light 模式只有基类', () => {
    expect(getLhConfigProviderClasses('light')).toEqual(['lh-config-provider'])
  })

  it('默认 mode 为 light', () => {
    expect(LH_CONFIG_PROVIDER_DEFAULTS.mode).toBe('light')
  })
})