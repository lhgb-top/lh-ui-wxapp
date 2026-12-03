/**
 * lh-timeline logic 逻辑层单测
 *
 * 从 tests/components.spec.ts 按组件拆分（测试深度重构 Track B）；
 * 只测各组件 logic.ts 纯函数（share core 契约的端侧包装），断言保持原样。
 */
import { describe, expect, it } from 'vitest'

import {
  buildTimelineItemPositions,
  getTimelineClasses,
  LH_TIMELINE_DEFAULTS,
} from '../../src/components/lh-timeline/logic'

describe('lh-timeline logic', () => {
  it('alternate 容器修饰', () => {
    expect(
      getTimelineClasses({ ...LH_TIMELINE_DEFAULTS, mode: 'alternate' }),
    ).toContain('lh-timeline--alternate')
    expect(getTimelineClasses({ ...LH_TIMELINE_DEFAULTS })).toEqual(['lh-timeline'])
  })

  it('位置参数：alternate 奇偶交替 + 末项标记', () => {
    const positions = buildTimelineItemPositions(3, 'alternate')
    expect(positions[0].side).toBe('left')
    expect(positions[1].side).toBe('right')
    expect(positions[2].isLast).toBe(true)
  })

  it('left 模式全部靠左', () => {
    const positions = buildTimelineItemPositions(2, 'left')
    expect(positions.every((p) => p.side === 'left')).toBe(true)
  })
})