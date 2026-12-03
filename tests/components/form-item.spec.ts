/**
 * lh-form-item logic 逻辑层单测
 *
 * 从 tests/components.spec.ts 按组件拆分（测试深度重构 Track B）；
 * 只测各组件 logic.ts 纯函数（share core 契约的端侧包装），断言保持原样。
 */
import { describe, expect, it } from 'vitest'

import {
  isItemRequired,
  mergeFormItemRules,
  validateItemField,
} from '../../src/components/lh-form-item/logic'

describe('lh-form-item logic', () => {
  it('规则合并：form 与 item 规则拼接', () => {
    const merged = mergeFormItemRules([{ required: true }], [{ min: 3 }])
    expect(merged).toHaveLength(2)
  })

  it('必填判定：显式 required 优先，否则按规则推断', () => {
    expect(isItemRequired(false, [{ required: true }])).toBe(false)
    expect(isItemRequired(undefined, [{ required: true }])).toBe(true)
    expect(isItemRequired(undefined, [])).toBe(false)
  })

  it('必填校验失败返回错误文案', () => {
    const result = validateItemField('', [{ required: true, message: '必填' }], {}, '必填')
    expect(result).toBe('必填')
  })
})