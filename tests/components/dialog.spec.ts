/**
 * lh-dialog logic 逻辑层单测
 *
 * 从 tests/components.spec.ts 按组件拆分（测试深度重构 Track B）；
 * 只测各组件 logic.ts 纯函数（share core 契约的端侧包装），断言保持原样。
 */
import { describe, expect, it } from 'vitest'
import { canDialogClose, getDialogClasses } from '../../src/components/lh-dialog/logic'

describe('lh-dialog logic', () => {
  it('canClose 走 share 契约（modalClick 由 closeOnClickModal 控制）', () => {
    const base = {
      visible: true,
      title: '',
      width: undefined,
      top: undefined,
      lockScroll: true,
      closeOnClickModal: true,
      closeOnPressEscape: true,
      position: 'center' as const,
      zIndex: undefined,
    }
    expect(canDialogClose(base, 'modalClick')).toBe(true)
    expect(canDialogClose({ ...base, closeOnClickModal: false }, 'modalClick')).toBe(false)
    // 小程序无 ESC 键，escape 原因恒按声明值返回（端上忽略）
    expect(canDialogClose(base, 'escape')).toBe(true)
  })

  it('类名含 lh-dialog', () => {
    const classes = getDialogClasses({
      visible: true,
      title: '',
      width: undefined,
      top: undefined,
      lockScroll: true,
      closeOnClickModal: true,
      closeOnPressEscape: true,
      position: 'center',
      zIndex: undefined,
    })
    expect(classes.some((c) => c.startsWith('lh-dialog'))).toBe(true)
  })
})