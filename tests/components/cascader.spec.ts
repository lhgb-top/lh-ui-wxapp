/**
 * lh-cascader logic / lh-cascader 多选（M-w11 批次四） 逻辑层单测
 *
 * 从 tests/components.spec.ts 按组件拆分（测试深度重构 Track B）；
 * 只测各组件 logic.ts 纯函数（share core 契约的端侧包装），断言保持原样。
 */
import { describe, expect, it } from 'vitest'

import {
  buildCascaderTags,
  findCascaderPath,
  getCascaderClasses,
  getCascaderColumns,
  getCascaderDisplayText,
  LH_CASCADER_DEFAULTS,
  multiPathsToValues,
  searchCascaderNodes,
  toggleCascaderMultiPath,
} from '../../src/components/lh-cascader/logic'

describe('lh-cascader logic', () => {
  const options = [
    {
      value: 'zhejiang',
      label: '浙江',
      children: [{ value: 'hangzhou', label: '杭州' }],
    },
    { value: 'jiangsu', label: '江苏' },
  ]

  it('容器类（share getCascaderClassNames 真源）', () => {
    expect(getCascaderClasses(LH_CASCADER_DEFAULTS, true)).toContain('lh-cascader--visible')
    expect(getCascaderClasses(LH_CASCADER_DEFAULTS, false)).toContain('lh-cascader')
  })

  it('展示文案：完整路径 + 分隔符（share 真源）', () => {
    const props = {
      ...LH_CASCADER_DEFAULTS,
      modelValue: ['zhejiang', 'hangzhou'],
      options,
    }
    expect(getCascaderDisplayText(props)).toBe('浙江/杭州')
  })

  it('show-all-levels=false 只取末级；emit-path=false 先还原路径', () => {
    const props = {
      ...LH_CASCADER_DEFAULTS,
      modelValue: ['hangzhou'],
      options,
      emitPath: false,
    }
    expect(getCascaderDisplayText(props)).toBe('浙江/杭州')
    const props2 = { ...props, showAllLevels: false }
    expect(getCascaderDisplayText(props2)).toBe('杭州')
  })

  it('面板列按 expandedValues 逐级展开', () => {
    const columns = getCascaderColumns(options, ['zhejiang'])
    expect(columns).toHaveLength(2)
    expect(columns[0]).toHaveLength(2)
    expect(columns[1]).toHaveLength(1)
    expect(columns[1][0].value).toBe('hangzhou')
  })

  it('搜索：大小写不敏感 + 携带路径（share 真源）', () => {
    const results = searchCascaderNodes(options, '杭')
    expect(results).toHaveLength(1)
    expect(results[0].path).toEqual(['zhejiang', 'hangzhou'])
  })

  it('路径还原（share findPathByValues 真源）', () => {
    const path = findCascaderPath(options, ['zhejiang', 'hangzhou'])
    expect(path?.nodes.map((n) => n.label)).toEqual(['浙江', '杭州'])
  })
})

describe('lh-cascader 多选（M-w11 批次四）', () => {
  const props = { ...LH_CASCADER_DEFAULTS }

  it('路径切换：追加 / 已选移除（uniapp selectNode 同构）', () => {
    const first = toggleCascaderMultiPath([], ['a', 'b'])
    expect(first).toEqual({ next: [['a', 'b']], exists: false })
    const second = toggleCascaderMultiPath(first.next, ['a', 'c'])
    expect(second.next).toEqual([['a', 'b'], ['a', 'c']])
    // 已选 → 移除
    const third = toggleCascaderMultiPath(second.next, ['a', 'b'])
    expect(third.next).toEqual([['a', 'c']])
    expect(third.exists).toBe(true)
  })

  it('多选值口径：发末级值数组（uniapp multiPathsToValues 同构）', () => {
    expect(multiPathsToValues([['a', 'b'], ['a', 'c']])).toEqual(['b', 'c'])
  })

  it('触发器标签：全量 / collapseTags 折叠 +N（uniapp visibleTags 同构）', () => {
    const options = [
      {
        label: '中国',
        value: 'cn',
        children: [
          { label: '广东', value: 'gd' },
          { label: '浙江', value: 'zj' },
        ],
      },
    ]
    const selected = [['cn', 'gd'], ['cn', 'zj']]
    const full = buildCascaderTags({ ...props, options }, selected)
    expect(full).toEqual({ tags: ['中国/广东', '中国/浙江'], moreCount: 0 })
    const collapsed = buildCascaderTags({ ...props, options, collapseTags: true }, selected)
    expect(collapsed).toEqual({ tags: ['中国/广东'], moreCount: 1 })
  })
})