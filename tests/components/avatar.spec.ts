/**
 * lh-avatar logic 逻辑层单测
 *
 * 从 tests/components.spec.ts 按组件拆分（测试深度重构 Track B）；
 * 只测各组件 logic.ts 纯函数（share core 契约的端侧包装），断言保持原样。
 */
import { describe, expect, it } from 'vitest'

import { getAvatarClasses, getAvatarDisplayText, hasAvatarImage } from '../../src/components/lh-avatar/logic'

describe('lh-avatar logic', () => {
  it('文字头像取首字（码点安全）', () => {
    expect(getAvatarDisplayText({ text: '水墨' } as never)).toBe('水')
    expect(getAvatarDisplayText({ text: 'Alice' } as never)).toBe('A')
  })

  it('空 src 不可用、http/相对路径可用', () => {
    expect(hasAvatarImage({ src: '' } as never)).toBe(false)
    expect(hasAvatarImage({ src: 'https://a.b/c.png' } as never)).toBe(true)
    expect(hasAvatarImage({ src: './local.png' } as never)).toBe(true)
  })

  it('class 挂尺寸与形状修饰', () => {
    const classes = getAvatarClasses({ size: 'large', shape: 'square' } as never)
    expect(classes).toContain('lh-avatar--large')
    expect(classes).toContain('lh-avatar--square')
  })
})