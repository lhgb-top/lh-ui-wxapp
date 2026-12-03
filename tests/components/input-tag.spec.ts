/**
 * lh-input-tag logic 逻辑层单测
 *
 * 从 tests/components.spec.ts 按组件拆分（测试深度重构 Track B）；
 * 只测各组件 logic.ts 纯函数（share core 契约的端侧包装），断言保持原样。
 */
import { describe, expect, it } from 'vitest'

import {
  commitInputTag,
  endsWithTrigger,
  getInputTagClasses,
  LH_INPUT_TAG_DEFAULTS,
  normalizeTrigger,
  removeTag,
  stripTrailingTrigger,
} from '../../src/components/lh-input-tag/logic'

describe('lh-input-tag logic', () => {
  it('容器类（share getInputTagClassNames 真源）：disabled / readonly 修饰', () => {
    expect(getInputTagClasses({ ...LH_INPUT_TAG_DEFAULTS })).toEqual(['lh-input-tag'])
    expect(
      getInputTagClasses({ ...LH_INPUT_TAG_DEFAULTS, disabled: true, readonly: true }),
    ).toEqual(['lh-input-tag', 'lh-input-tag--disabled', 'lh-input-tag--readonly'])
  })

  it('提交标签（share insertInputTag 真源）：成功 / 空串 / 重复 / 上限', () => {
    const props = { ...LH_INPUT_TAG_DEFAULTS }
    expect(commitInputTag(['a'], 'b', props)).toEqual({
      tags: ['a', 'b'],
      inserted: true,
    })
    expect(commitInputTag(['a'], '  ', props).inserted).toBe(false)
    // 默认不允许重复：trim 后已存在 → 拒绝
    expect(commitInputTag(['a'], ' a ', props).inserted).toBe(false)
    // 允许重复：trim 后追加
    expect(commitInputTag(['a'], ' a ', { ...props, allowDuplicate: true })).toEqual({
      tags: ['a', 'a'],
      inserted: true,
    })
    expect(
      commitInputTag(['a'], 'b', { ...props, max: 1 }).inserted,
    ).toBe(false)
  })

  it('触发键：enter 白名单 / 非法值回退 enter；尾字符判定（MP 无按键事件）', () => {
    expect(normalizeTrigger('comma')).toBe('comma')
    expect(normalizeTrigger('enter')).toBe('enter')
    expect(normalizeTrigger('unknown')).toBe('enter')
    expect(endsWithTrigger('ab,', 'comma')).toBe(true)
    expect(endsWithTrigger('ab ', 'space')).toBe(true)
    expect(endsWithTrigger('ab', 'comma')).toBe(false)
    expect(endsWithTrigger('ab', 'enter')).toBe(false)
    expect(stripTrailingTrigger('ab,')).toBe('ab')
  })

  it('删除标签（share removeInputTag 真源）：越界返回原数组', () => {
    expect(removeTag(['a', 'b'], 0)).toEqual(['b'])
    expect(removeTag(['a'], 5)).toEqual(['a'])
  })
})