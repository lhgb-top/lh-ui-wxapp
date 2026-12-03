/**
 * lh-select logic 逻辑层单测
 *
 * 从 tests/components.spec.ts 按组件拆分（测试深度重构 Track B）；
 * 只测各组件 logic.ts 纯函数（share core 契约的端侧包装），断言保持原样。
 */
import { describe, expect, it } from 'vitest'

import {
  buildPopperStyle as buildSelectPopperStyle,
  filterSelectOptions,
  getInitialPopperStyle as getInitialSelectPopperStyle,
  getSelectClasses,
  LH_SELECT_DEFAULTS,
} from '../../src/components/lh-select/logic'

describe('lh-select logic', () => {
  it('容器类：visible / disabled 修饰', () => {
    expect(getSelectClasses(LH_SELECT_DEFAULTS, true)).toContain('lh-select--visible')
    expect(
      getSelectClasses({ ...LH_SELECT_DEFAULTS, disabled: true }, false),
    ).toContain('lh-select--disabled')
  })

  it('筛选：大小写不敏感（share 真源）', () => {
    const options = [
      { label: 'Apple', value: 'a' },
      { label: 'Banana', value: 'b' },
    ]
    expect(filterSelectOptions(options, 'app')).toHaveLength(1)
    expect(filterSelectOptions(options, '')).toHaveLength(2)
  })

  it('弹层初始 style 隐藏，最终 style 可见 + z-index（宽度随触发器）', () => {
    expect(getInitialSelectPopperStyle()).toContain('visibility: hidden;')
    expect(buildSelectPopperStyle(100, 200, 2001, 160)).toContain('visibility: visible;')
    expect(buildSelectPopperStyle(100, 200, 2001, 160)).toContain('z-index: 2001;')
    expect(buildSelectPopperStyle(100, 200, 2001, 160)).toContain('width: 160px;')
    expect(buildSelectPopperStyle(100, 200, 2001, null)).not.toContain('width:')
  })
})