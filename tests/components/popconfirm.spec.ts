/**
 * lh-popconfirm logic 逻辑层单测
 *
 * 从 tests/components.spec.ts 按组件拆分（测试深度重构 Track B）；
 * 只测各组件 logic.ts 纯函数（share core 契约的端侧包装），断言保持原样。
 */
import { describe, expect, it } from 'vitest'

import {
  getPopconfirmClasses,
  getPopconfirmIcon,
  LH_POPCONFIRM_DEFAULTS,
} from '../../src/components/lh-popconfirm/logic'

describe('lh-popconfirm logic', () => {
  it('弹层类（share 真源：__popper + type + 方位修饰）', () => {
    const classes = getPopconfirmClasses(LH_POPCONFIRM_DEFAULTS, 'top')
    expect(classes).toContain('lh-popconfirm__popper')
    expect(classes).toContain(`lh-popconfirm__popper--${LH_POPCONFIRM_DEFAULTS.type}`)
    expect(classes).toContain('lh-popconfirm__popper--top')
  })

  it('语义图标映射（share 真源）', () => {
    expect(getPopconfirmIcon('info')).toBe('info')
    expect(getPopconfirmIcon('danger')).toBe('error')
  })
})