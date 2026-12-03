/**
 * lh-timeline-item logic 逻辑层单测
 *
 * 从 tests/components.spec.ts 按组件拆分（测试深度重构 Track B）；
 * 只测各组件 logic.ts 纯函数（share core 契约的端侧包装），断言保持原样。
 */
import { describe, expect, it } from 'vitest'

import {
  getTimelineItemClasses,
  LH_TIMELINE_ITEM_DEFAULTS,
} from '../../src/components/lh-timeline-item/logic'

describe('lh-timeline-item logic', () => {
  it('节点类：语义类型 / 空心 / 右侧 / 末项', () => {
    const classes = getTimelineItemClasses(
      { ...LH_TIMELINE_ITEM_DEFAULTS, type: 'success', hollow: true },
      { side: 'right', isLast: true, mode: 'alternate' },
    )
    expect(classes).toContain('lh-timeline__item--success')
    expect(classes).toContain('lh-timeline__item--hollow')
    expect(classes).toContain('lh-timeline__item--right')
    expect(classes).toContain('lh-timeline__item--last')
  })
})