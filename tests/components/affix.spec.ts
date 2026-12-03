/**
 * lh-affix logic 逻辑层单测
 *
 * 从 tests/components.spec.ts 按组件拆分（测试深度重构 Track B）；
 * 只测各组件 logic.ts 纯函数（share core 契约的端侧包装），断言保持原样。
 */
import { describe, expect, it } from 'vitest'

import {
  getAffixPlaceholderStyle,
  getAffixStyle,
  isAffixFixedState,
  LH_AFFIX_DEFAULTS,
} from '../../src/components/lh-affix/logic'

describe('lh-affix logic', () => {
  it('吸顶判定（share 真源）', () => {
    const props = { ...LH_AFFIX_DEFAULTS, offsetTop: 100 }
    expect(isAffixFixedState({ top: 50, bottom: 80 }, props, 667)).toBe(true)
    expect(isAffixFixedState({ top: 150, bottom: 180 }, props, 667)).toBe(false)
  })

  it('吸底判定（offsetBottom 优先）', () => {
    const props = { ...LH_AFFIX_DEFAULTS, offsetBottom: 50 }
    // 距底部 37px < 50px 阈值 → 吸底
    expect(isAffixFixedState({ top: 500, bottom: 630 }, props, 667)).toBe(true)
    expect(isAffixFixedState({ top: 100, bottom: 200 }, props, 667)).toBe(false)
  })

  it('fixed style 含 top 与宽高；占位含高度', () => {
    expect(getAffixStyle(LH_AFFIX_DEFAULTS, { width: 100, height: 40 })).toContain('top: 0px;')
    expect(getAffixStyle(LH_AFFIX_DEFAULTS, { width: 100, height: 40 })).toContain('height: 40px;')
    expect(getAffixPlaceholderStyle(40)).toContain('height: 40px;')
  })
})