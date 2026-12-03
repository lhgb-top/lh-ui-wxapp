/**
 * lh-link logic 逻辑层单测
 *
 * 从 tests/components.spec.ts 按组件拆分（测试深度重构 Track B）；
 * 只测各组件 logic.ts 纯函数（share core 契约的端侧包装），断言保持原样。
 */
import { describe, expect, it } from 'vitest'

import {
  getLinkClasses,
  LH_LINK_DEFAULTS,
} from '../../src/components/lh-link/logic'

describe('lh-link logic', () => {
  it('容器类（share getLinkClassNames 真源）：default 恒基类，类型 / 下划线 / 禁用修饰', () => {
    expect(getLinkClasses({ ...LH_LINK_DEFAULTS })).toEqual(['lh-link'])
    expect(
      getLinkClasses({ ...LH_LINK_DEFAULTS, type: 'primary', underline: 'always', disabled: true }),
    ).toEqual(['lh-link', 'lh-link--primary', 'lh-link--underline-always', 'lh-link--disabled'])
    expect(
      getLinkClasses({ ...LH_LINK_DEFAULTS, underline: 'none' }),
    ).toEqual(['lh-link', 'lh-link--underline-none'])
  })

  it('非法值降级：type 非 default 即输出原值（share 白名单兜底），underline 非白名单回退 hover', () => {
    expect(getLinkClasses({ ...LH_LINK_DEFAULTS, type: 'unknown' })).toEqual(['lh-link'])
    expect(getLinkClasses({ ...LH_LINK_DEFAULTS, underline: 'unknown' })).toEqual(['lh-link'])
  })
})