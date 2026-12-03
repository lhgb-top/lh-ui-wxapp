/**
 * lh-drawer logic 逻辑层单测
 *
 * 从 tests/components.spec.ts 按组件拆分（测试深度重构 Track B）；
 * 只测各组件 logic.ts 纯函数（share core 契约的端侧包装），断言保持原样。
 */
import { describe, expect, it } from 'vitest'

import {
  canDrawerCloseBy,
  getDrawerClasses,
  getDrawerPanelStyleText,
  LH_DRAWER_DEFAULTS,
  LH_DRAWER_TRANSITION_MS,
} from '../../src/components/lh-drawer/logic'

describe('lh-drawer logic', () => {
  it('容器类与过渡阶段类（share 修饰 + 端内阶段类）', () => {
    expect(getDrawerClasses(LH_DRAWER_DEFAULTS, 'idle')).toContain('lh-drawer--right')
    expect(getDrawerClasses(LH_DRAWER_DEFAULTS, 'enter-from')).toContain(
      'lh-drawer-fade-enter-from',
    )
    expect(getDrawerClasses(LH_DRAWER_DEFAULTS, 'leave')).toContain('lh-drawer-fade-leave-to')
  })

  it('面板尺寸：左右出宽 / 上下出高（share 真源 + 数字转 px）', () => {
    expect(getDrawerPanelStyleText({ ...LH_DRAWER_DEFAULTS, direction: 'right', size: 200 })).toContain('width: 200px;')
    expect(getDrawerPanelStyleText({ ...LH_DRAWER_DEFAULTS, direction: 'top', size: '30%' })).toContain('height: 30%;')
  })

  it('maskClosable 默认 true（UI 层覆盖 share 的 ?? false）；ESC 声明但可关', () => {
    expect(canDrawerCloseBy(LH_DRAWER_DEFAULTS, 'maskClick')).toBe(true)
    expect(canDrawerCloseBy({ ...LH_DRAWER_DEFAULTS, maskClosable: false }, 'maskClick')).toBe(false)
  })

  it('过渡时长与 share scss 对齐（300ms）', () => {
    expect(LH_DRAWER_TRANSITION_MS).toBe(300)
  })
})