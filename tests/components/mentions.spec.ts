/**
 * lh-mentions logic 逻辑层单测
 *
 * 从 tests/components.spec.ts 按组件拆分（测试深度重构 Track B）；
 * 只测各组件 logic.ts 纯函数（share core 契约的端侧包装），断言保持原样。
 */
import { describe, expect, it } from 'vitest'

import {
  extractMentions,
  filterMentionsOptions,
  getMentionsClasses,
  getTrailingMentionContext,
  LH_MENTIONS_DEFAULTS,
  applyMention,
} from '../../src/components/lh-mentions/logic'

describe('lh-mentions logic', () => {
  it('容器类：disabled / visible 修饰', () => {
    expect(getMentionsClasses({ ...LH_MENTIONS_DEFAULTS }, false)).toEqual(['lh-mentions'])
    expect(
      getMentionsClasses({ ...LH_MENTIONS_DEFAULTS, disabled: true }, true),
    ).toEqual(['lh-mentions', 'lh-mentions--disabled', 'lh-mentions--visible'])
  })

  it('提及上下文（share getMentionContext 真源，端内光标恒取末尾）', () => {
    const active = getTrailingMentionContext('@张', '@')
    expect(active.active).toBe(true)
    expect(active.searchText).toBe('张')
    const plain = getTrailingMentionContext('你好@张 三', '@')
    // 光标在末尾，'@张' 后遇空白：不处于活动提及（判定由空白截断）
    expect(plain.active).toBe(false)
    const email = getTrailingMentionContext('a@b', '@')
    expect(email.active).toBe(false)
  })

  it('候选过滤（share filterMentionOptions 真源）：空搜索串返回全部', () => {
    const options = [{ label: '张三' }, { label: '李四' }]
    expect(filterMentionsOptions(options, '')).toHaveLength(2)
    expect(filterMentionsOptions(options, '李').map((o) => o.label)).toEqual(['李四'])
  })

  it('选中写回（share insertMention 真源）：prefix + label + 空格', () => {
    const context = getTrailingMentionContext('你好 @张', '@')
    expect(applyMention('你好 @张', context, { label: '张三' }, '@')).toBe(
      '你好 @张三 ',
    )
    // 不活动上下文原样返回
    expect(applyMention('你好', getTrailingMentionContext('你好', '@'), { label: '张三' }, '@')).toBe('你好')
  })

  it('从文本提取已完成提及（share getMentions 真源，邮箱伪前缀跳过）', () => {
    expect(extractMentions('@张三 @李四', '@')).toEqual(['张三', '李四'])
    expect(extractMentions('a@b.com', '@')).toEqual([])
  })
})