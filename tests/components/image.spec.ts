/**
 * lh-image logic 逻辑层单测
 *
 * 从 tests/components.spec.ts 按组件拆分（测试深度重构 Track B）；
 * 只测各组件 logic.ts 纯函数（share core 契约的端侧包装），断言保持原样。
 */
import { describe, expect, it } from 'vitest'

import { getImageClasses, getImageMode, getPreviewUrls } from '../../src/components/lh-image/logic'

describe('lh-image logic', () => {
  it('fit → mode 映射（scale-down 偏离取 aspectFit）', () => {
    expect(getImageMode({ fit: 'contain' } as never)).toBe('aspectFit')
    expect(getImageMode({ fit: 'cover' } as never)).toBe('aspectFill')
    expect(getImageMode({ fit: 'scale-down' } as never)).toBe('aspectFit')
  })

  it('preview 列表未传退化为 [src]', () => {
    expect(
      getPreviewUrls({ src: 'a.png', previewSrcList: [] } as never),
    ).toEqual(['a.png'])
    expect(
      getPreviewUrls({ src: 'a.png', previewSrcList: ['b.png', 'c.png'] } as never),
    ).toEqual(['b.png', 'c.png'])
  })

  it('preview 可点击挂 --previewable', () => {
    expect(getImageClasses({ fit: 'cover', preview: true } as never)).toContain('lh-image--previewable')
  })
})