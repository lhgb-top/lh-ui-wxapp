/**
 * lh-form logic 逻辑层单测
 *
 * 从 tests/components.spec.ts 按组件拆分（测试深度重构 Track B）；
 * 只测各组件 logic.ts 纯函数（share core 契约的端侧包装），断言保持原样。
 */
import { describe, expect, it } from 'vitest'

import {
  getFormClasses,
  getFormLabelStyleText,
  getFormFieldValueSafe,
  LH_FORM_DEFAULTS,
} from '../../src/components/lh-form/logic'

describe('lh-form logic', () => {
  it('容器类含 label-position 修饰；inline 开关', () => {
    expect(getFormClasses(LH_FORM_DEFAULTS)).toContain('lh-form--label-right')
    expect(getFormClasses({ ...LH_FORM_DEFAULTS, inline: true })).toContain('lh-form--inline')
  })

  it('标签宽度 style：数字转 px，空值返回空串', () => {
    expect(getFormLabelStyleText(80)).toBe('width: 80px;')
    expect(getFormLabelStyleText('')).toBe('')
  })

  it('字段取值走 share 真源', () => {
    expect(getFormFieldValueSafe({ name: 'lh' }, 'name')).toBe('lh')
    expect(getFormFieldValueSafe({}, 'missing')).toBe(undefined)
  })
})