/**
 * lh-descriptions logic 逻辑层单测
 *
 * 从 tests/components.spec.ts 按组件拆分（测试深度重构 Track B）；
 * 只测各组件 logic.ts 纯函数（share core 契约的端侧包装），断言保持原样。
 */
import { describe, expect, it } from 'vitest'

import {
  buildDescriptionViewRows,
  getDescriptionsClasses,
  getDescriptionsLabelBasis,
  LH_DESCRIPTIONS_DEFAULTS,
} from '../../src/components/lh-descriptions/logic'

describe('lh-descriptions logic', () => {
  it('容器 border 修饰', () => {
    expect(
      getDescriptionsClasses({ ...LH_DESCRIPTIONS_DEFAULTS, border: true }),
    ).toContain('lh-descriptions--border')
  })

  it('行结构：span 归一 + 换行 + 末行补位（share buildDescriptionRows 真源）', () => {
    const rows = buildDescriptionViewRows({
      ...LH_DESCRIPTIONS_DEFAULTS,
      column: 3,
      items: [
        { label: 'A', value: '1' },
        { label: 'B', value: '2', span: 2 },
        { label: 'C', value: '3' },
      ],
    })
    expect(rows).toHaveLength(2)
    expect(rows[0].cells).toHaveLength(2)
    expect(rows[0].cells[0].span).toBe(1)
    expect(rows[0].cells[1].span).toBe(2)
    // 第二行只有一个 1 列条目，补 2 列占位
    expect(rows[1].cells).toHaveLength(1)
    expect(rows[1].filler).toBe(2)
    expect(rows[1].fillerBasis).toBe(`${(2 * 100) / 3}%`)
  })

  it('flex 基数：label = 100/(column*2)%，content = span*100/column - labelBasis', () => {
    expect(getDescriptionsLabelBasis({ ...LH_DESCRIPTIONS_DEFAULTS, column: 3 })).toBe(
      `${100 / 6}%`,
    )
    expect(
      buildDescriptionViewRows({
        ...LH_DESCRIPTIONS_DEFAULTS,
        column: 3,
        items: [{ label: 'A', value: '1' }],
      })[0].cells[0].contentBasis,
    ).toBe(`${100 / 3 - 100 / 6}%`)
  })
})