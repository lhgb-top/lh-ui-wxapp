/**
 * lh-text logic 逻辑层单测
 *
 * 从 tests/components.spec.ts 按组件拆分（测试深度重构 Track B）；
 * 只测各组件 logic.ts 纯函数（share core 契约的端侧包装），断言保持原样。
 */
import { describe, expect, it } from 'vitest'

import {
  getCopyText,
  getEllipsisStyleString,
  getTextClasses,
  LH_TEXT_DEFAULTS,
} from '../../src/components/lh-text/logic'

describe('lh-text logic', () => {
  it('容器类（share getTextClassNames 真源）：级别恒输出，语义 / 布尔修饰按需', () => {
    expect(getTextClasses({ ...LH_TEXT_DEFAULTS })).toEqual(['lh-text', 'lh-text--p'])
    expect(
      getTextClasses({ ...LH_TEXT_DEFAULTS, level: 'h2', type: 'success', strong: true }),
    ).toEqual(['lh-text', 'lh-text--h2', 'lh-text--success', 'lh-text--strong'])
    expect(
      getTextClasses({ ...LH_TEXT_DEFAULTS, ellipsis: true }),
    ).toEqual(['lh-text', 'lh-text--p', 'lh-text--ellipsis'])
    expect(
      getTextClasses({ ...LH_TEXT_DEFAULTS, ellipsis: 3, mark: true, code: true, disabled: true }),
    ).toEqual([
      'lh-text',
      'lh-text--p',
      'lh-text--mark',
      'lh-text--code',
      'lh-text--disabled',
      'lh-text--ellipsis-3',
    ])
  })

  it('多行省略内联样式（share getEllipsisStyle 真源）：单行省略为空串', () => {
    expect(getEllipsisStyleString({ ...LH_TEXT_DEFAULTS, ellipsis: 3 })).toContain(
      '-webkit-line-clamp: 3;',
    )
    expect(getEllipsisStyleString({ ...LH_TEXT_DEFAULTS, ellipsis: true })).toBe('')
    expect(getEllipsisStyleString({ ...LH_TEXT_DEFAULTS })).toBe('')
  })

  it('复制内容归一：copy-text 为端内唯一来源，未传告警回退空串', () => {
    expect(getCopyText({ ...LH_TEXT_DEFAULTS, copyable: true, copyText: '待复制' })).toBe('待复制')
    expect(getCopyText({ ...LH_TEXT_DEFAULTS, copyable: true, copyText: '' })).toBe('')
    // 未开启 copyable 时不告警
    expect(getCopyText({ ...LH_TEXT_DEFAULTS })).toBe('')
  })
})