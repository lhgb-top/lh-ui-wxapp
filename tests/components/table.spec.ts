/**
 * lh-table logic 逻辑层单测
 *
 * 从 tests/components.spec.ts 按组件拆分（测试深度重构 Track B）；
 * 只测各组件 logic.ts 纯函数（share core 契约的端侧包装），断言保持原样。
 */
import { describe, expect, it } from 'vitest'

import {
  buildFilterPanel,
  buildTableView,
  findFilterColumn,
  getMpContentWidth,
  getSortIcon,
  getTableViewportFallback,
  LH_TABLE_DEFAULTS,
  nextSortState,
  normalizeSize,
  toggleDraftValue,
} from '../../src/components/lh-table/logic'

describe('lh-table logic', () => {
  const columns = [
    { prop: 'name', label: '名称', width: 120 },
    {
      prop: 'info',
      label: '信息组',
      children: [
        { prop: 'age', label: '年龄', width: 80, sortable: true },
        { prop: 'city', label: '城市', width: 120 },
      ],
    },
  ]
  const data = [
    { id: 1, name: '张三', age: 30, city: '北京' },
    { id: 2, name: '李四', age: 25, city: '上海' },
    { id: 3, name: '王五', age: 28, city: '广州' },
  ]
  const props = { ...LH_TABLE_DEFAULTS, data, columns }

  const state = (overrides: Record<string, unknown> = {}) => ({
    sortProp: undefined,
    sortOrder: undefined,
    filteredValues: {},
    scrollTop: 0,
    viewportHeight: 300,
    ...overrides,
  })

  it('容器类含 stripe / border / virtual 修饰（share 真源）', () => {
    const view = buildTableView(props, state())
    expect(view.classes).toContain('lh-table')
    expect(view.classes.some((c) => c.startsWith('lh-table--default'))).toBe(true)
    const virtual = buildTableView({ ...props, height: 200 }, state())
    expect(virtual.classes.some((c) => c.includes('--virtual'))).toBe(true)
    expect(virtual.virtual).toBe(true)
  })

  it('多级表头展开：叶子列 3 个，表头分两级（share buildHeaderCells 真源）', () => {
    const view = buildTableView(props, state())
    expect(view.headerRows).toHaveLength(2)
    expect(view.headerRows[0]).toHaveLength(2)
    expect(view.headerRows[1]).toHaveLength(2)
    expect(view.leafColumns).toHaveLength(3)
    // 组表头跨 2 个叶子列
    const groupCell = view.headerRows[0].find((c) => c.prop === 'info')
    expect(groupCell?.style).toContain('grid-column: 2 / 4')
  })

  it('排序：asc / desc 循环（share sortTableRows 真源）', () => {
    const asc = buildTableView(props, state({ sortProp: 'age', sortOrder: 'asc' }))
    expect(asc.rows.map((r) => r.cells[1].text)).toEqual(['25', '28', '30'])
    const desc = buildTableView(props, state({ sortProp: 'age', sortOrder: 'desc' }))
    expect(desc.rows.map((r) => r.cells[1].text)).toEqual(['30', '28', '25'])
    const idle = buildTableView(props, state({ sortProp: 'age', sortOrder: undefined }))
    expect(idle.rows.map((r) => r.cells[1].text)).toEqual(['30', '25', '28'])
  })

  it('排序状态机：无 → asc → desc → 无（share cycleSortOrder 真源）', () => {
    const age = columns[1].children![0]
    expect(nextSortState(age, undefined, undefined)).toEqual({ prop: 'age', order: 'asc' })
    expect(nextSortState(age, 'age', 'asc')).toEqual({ prop: 'age', order: 'desc' })
    expect(nextSortState(age, 'age', 'desc')).toEqual({ prop: undefined, order: undefined })
    // 切换排序列从无到有
    expect(nextSortState(columns[0], 'age', 'desc')).toEqual({ prop: 'name', order: 'asc' })
  })

  it('筛选：列间 AND、列内 OR（share filterTableRows 真源）', () => {
    const view = buildTableView(
      props,
      state({ filteredValues: { city: ['北京', '上海'] } }),
    )
    expect(view.rows.map((r) => r.cells[0].text)).toEqual(['张三', '李四'])
    expect(view.hasRows).toBe(true)
  })

  it('虚拟滚动开窗（share computeRange 真源）', () => {
    const bigData = Array.from({ length: 200 }, (_, i) => ({
      id: i + 1,
      name: '项 ' + i,
      age: 20 + (i % 30),
      city: '北京',
    }))
    const big = buildTableView(
      { ...props, data: bigData, height: 200 },
      state({ scrollTop: 100 }),
    )
    expect(big.rows.length).toBeLessThan(bigData.length)
    expect(big.totalHeight).toBe(bigData.length * 48)
    expect(big.windowStyle).toContain('translateY(')
  })

  it('斑马纹：奇数行索引补 --even 修饰类', () => {
    const view = buildTableView({ ...props, stripe: true }, state())
    expect(view.rows[1].classes).toContain('lh-table__row--even')
    expect(view.rows[0].classes).not.toContain('lh-table__row--even')
  })

  it('MP 内层宽度：叶子列全部可换算 px 时取总和', () => {
    const leafColumns = [
      { prop: 'name', label: '名称', width: 120 },
      { prop: 'age', label: '年龄', width: 80 },
      { prop: 'city', label: '城市', width: 120 },
    ] as never
    expect(getMpContentWidth(leafColumns)).toBe('320px')
    expect(getMpContentWidth([{ prop: 'a', label: 'A' } as never])).toBe(undefined)
  })

  it('尺寸归一：数字补 px，无单位数字串补 px', () => {
    expect(normalizeSize(200)).toBe('200px')
    expect(normalizeSize('200')).toBe('200px')
    expect(normalizeSize('50%')).toBe('50%')
    expect(normalizeSize(null)).toBe(undefined)
  })

  it('排序图标按方向', () => {
    expect(getSortIcon('asc')).toBe('↑')
    expect(getSortIcon('desc')).toBe('↓')
    expect(getSortIcon(undefined)).toBe('↕')
  })

  it('筛选面板：草稿切换 + 单列面板渲染', () => {
    const city = columns[1].children![1]
    const filters = [
      { text: '北京', value: '北京' },
      { text: '上海', value: '上海' },
    ]
    const column = { ...city, filters }
    const panel = buildFilterPanel(column, ['北京'])
    expect(panel?.options.map((o) => o.checked)).toEqual([true, false])
    expect(toggleDraftValue(['北京'], '上海')).toEqual(['北京', '上海'])
    expect(toggleDraftValue(['北京', '上海'], '北京')).toEqual(['上海'])
    expect(findFilterColumn(props.columns, 'city')?.label).toBe('城市')
    expect(findFilterColumn(props.columns, 'missing')).toBe(null)
  })

  it('视口兜底（E-2）：数值 height 先行，max-height 次之，字符串待度量', () => {
    expect(getTableViewportFallback({ ...LH_TABLE_DEFAULTS, height: 400 })).toBe(400)
    expect(
      getTableViewportFallback({ ...LH_TABLE_DEFAULTS, height: null, maxHeight: 500 }),
    ).toBe(500)
    // 字符串高度在 ready 度量完成前无兜底（组件层回退 0，待度量校准）
    expect(getTableViewportFallback({ ...LH_TABLE_DEFAULTS, height: '50vh' })).toBe(0)
    expect(getTableViewportFallback({ ...LH_TABLE_DEFAULTS, height: null })).toBe(0)
  })
})