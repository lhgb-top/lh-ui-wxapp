/**
 * lh-table 组件逻辑胶水（引 share core 纯函数）
 *
 * 【契约】与 plus / uniapp 的 Table props 对齐（端内可行子集）：data /
 * columns / height / max-height / row-height / stripe / border / size /
 * row-key / default-sort-prop / default-sort-order /
 * default-filtered-values。事件 sort-change / filter-change /
 * update:filtered-values / row-click / cell-click。share 的
 * buildHeaderCells / flattenLeafColumns / getGridTemplate /
 * getTableCellClassNames / getTableClassNames / sortTableRows /
 * filterTableRows / cycleSortOrder / getCellValue / computeVisibleRange /
 * getStickyOffsets / clampColumnWidth 是真源。
 *
 * 【端内机制（对齐 uniapp 的 MP 分支）】
 * - 结构：外层 scroll-view（scroll-x）整表横向滚动 → 内层定宽 view
 *   （叶子列全部可换算 px 时取总和）→ 表头 + 表体 scroll-view（scroll-y）
 * - 虚拟滚动：height 属性开启，表体 phantom 撑总高 + window translateY，
 *   行高固定 rowHeight（默认 48，share LH_TABLE_ROW_HEIGHT 真源）
 * - 斑马纹：WXSS 不支持 :nth-child，净化期由 build-styles 改写为
 *   `--even` 修饰类，模板按渲染索引补类（同 uniapp MP 口径）
 * - 多级表头：buildHeaderCells 展开为扁平格 + 内联 grid 定位
 *   （grid-column / grid-row）
 * - 筛选面板：root-portal 承载 + 两帧度量 + 页内透明遮罩，草稿 → 确定
 *
 * 【端内降级登记】
 * - 固定列 sticky 剔除：share 的 fixed-left/right 偏移规则净化后为 H5-only
 *   剔除项（WXSS 内联 left/right 给 fixed 定位用，端上不可靠），端上不输出
 * - 列宽拖拽（resizable）与键盘步进不接入（mousedown 语义不存在）
 * - sorter / formatter / filterMethod 为函数，无法跨 properties 传递，
 *   不接入（排序走 share 默认比较，筛选按 prop 全等兜底）
 * - 受控 filtered-values 非 null 时受控生效（筛选仅发 update:filtered-values，
 *   视图由 observer 驱动），否则以 default-filtered-values 初始化的内部
 *   状态管理；slot 自定义单元格不接入（端内插槽表达力受限，单元格文案
 *   走 getCellValue）；文案走 share locales（utils/locale.ts 通路）
 */
import {
  buildHeaderCells,
  cycleSortOrder,
  filterTableRows,
  flattenLeafColumns,
  getCellValue,
  getGridTemplate,
  getTableClassNames,
  getTableCellClassNames,
  getStickyOffsets,
  getTableSortAria,
  LH_TABLE_ROW_HEIGHT,
  sortTableRows,
} from '@lh-ui/share/lib/core/table/logic'
import { computeRange } from '@lh-ui/share/lib/core/shared/virtual'
import type {
  LhTableCellSticky,
  LhTableColumn,
  LhTableHeaderCell,
  LhTableRow,
  LhTableSortOrder,
} from '@lh-ui/share/lib/core/table/types'
import { styleToString } from '../../utils/props'

/** 表头渲染格 */
export interface LhTableHeaderCellView {
  key: string
  label: string
  level: number
  classes: string
  style: string
  sortable: boolean
  sortIcon: string
  sortActive: boolean
  /** 排序语义（share getTableSortAria 真源展平）：ascending / descending / none，不可排序列空串 */
  ariaSort: string
  showFilter: boolean
  filterTriggerId: string
  filterActive: boolean
  prop: string
}

/**
 * 排序列的 aria-sort（share getTableSortAria 真源展平）
 *
 * asc → ascending / desc → descending / 可排序但未参与 → none；
 * 该列不支持排序 → 空串（share 约定不输出，端上空串落图同登记口径）。
 */
export function getTableSortAriaText(options: {
  sortOrder?: LhTableSortOrder
  sortable?: boolean
}): string {
  const aria = getTableSortAria(options)
  return typeof aria['aria-sort'] === 'string' ? String(aria['aria-sort']) : ''
}

/** 表体行渲染数据 */
export interface LhTableBodyRowView {
  key: string | number
  classes: string
  style: string
  cells: Array<{ key: string; text: string; classes: string; style: string }>
}

/** table 组件的属性 */
export interface LhTableProps {
  /** 行数据 */
  data: LhTableRow[]
  /** 列配置 */
  columns: LhTableColumn[]
  /** 表体高度（设置后启用虚拟滚动） */
  height: number | string | null
  /** 非虚拟模式下的最大高度 */
  maxHeight: number | string | null
  /** 虚拟滚动行高 */
  rowHeight: number
  /** 斑马纹 */
  stripe: boolean
  /** 单元格边框 */
  border: boolean
  /** 尺寸 */
  size: 'small' | 'default' | 'large'
  /** 行键字段名 */
  rowKey: string
  /** 默认排序列 */
  defaultSortProp: string
  /** 默认排序方向 */
  defaultSortOrder: LhTableSortOrder | undefined
  /** 默认筛选状态（键为列 prop） */
  defaultFilteredValues: Record<string, Array<string | number>>
  /** 受控筛选状态（非 null 时受控生效，筛选仅发 update:filtered-values） */
  filteredValues: Record<string, Array<string | number>> | null
}

/** 默认值与 plus / uniapp 的 withDefaults 一致（端内可行子集） */
export const LH_TABLE_DEFAULTS: LhTableProps = {
  data: [],
  columns: [],
  height: null,
  maxHeight: null,
  rowHeight: LH_TABLE_ROW_HEIGHT,
  stripe: false,
  border: false,
  size: 'default',
  rowKey: 'id',
  defaultSortProp: '',
  defaultSortOrder: undefined,
  defaultFilteredValues: {},
  filteredValues: null,
}

/** 内部状态（排序 / 筛选 / 虚拟滚动游标） */
export interface LhTableState {
  sortProp: string | undefined
  sortOrder: LhTableSortOrder | undefined
  filteredValues: Record<string, Array<string | number>>
  scrollTop: number
  viewportHeight: number
}

/** 尺寸归一：数字补 px（CSSOM 静默丢弃无单位长度） */
export function normalizeSize(value: string | number | null | undefined): string | undefined {
  if (value == null) return undefined
  if (typeof value === 'number') return value + 'px'
  const trimmed = String(value).trim()
  return /^\d+(\.\d+)?$/.test(trimmed) ? trimmed + 'px' : trimmed
}

/** 是否虚拟模式（height 属性存在即开启） */
export function isVirtualMode(props: LhTableProps): boolean {
  return props.height != null
}

/**
 * 虚拟模式视口兜底：表体 scroll-view 布局完成前（ready 之前）度量必然
 * 落空，以数值型 height（其次 max-height）先行——computeRange 拿到 0
 * 视口会退化成只渲染约 overscan*2 行，虚拟表体大面积空白。
 * 字符串高度度量完成前返回 0，由 ready 度量校准。
 */
export function getTableViewportFallback(props: LhTableProps): number {
  const height = typeof props.height === 'number' ? props.height : 0
  if (height > 0) return height
  const maxHeight = typeof props.maxHeight === 'number' ? props.maxHeight : 0
  return maxHeight > 0 ? maxHeight : 0
}

/** 排序图标：无序 ↕ / 升 ↑ / 降 ↓ */
export function getSortIcon(order: LhTableSortOrder | undefined): string {
  if (order === 'asc') return '↑'
  if (order === 'desc') return '↓'
  return '↕'
}

/**
 * MP 端横向滚动内层宽度：叶子列全部可换算为 px 时取总和，横向滚动生效；
 * 任意一列无法换算（无宽 / 百分比）则不设宽度（横向滚动可能不生效，
 * 已登记的平台限制）。
 */
export function getMpContentWidth(columns: LhTableColumn[]): string | undefined {
  if (columns.length === 0) return undefined
  let total = 0
  for (const column of columns) {
    if (typeof column.width === 'number') {
      total += column.width
      continue
    }
    if (typeof column.width === 'string') {
      const px = column.width.trim().match(/^(\d+(?:\.\d+)?)px$/)
      if (px) {
        total += parseFloat(px[1])
        continue
      }
    }
    return undefined
  }
  return total + 'px'
}

/** 行键取值（缺失回退索引，由调用方传入） */
export function rowKeyOf(row: LhTableRow, index: number, rowKey: string): string | number {
  const key = row[rowKey]
  return key == null ? index : key
}

/** 切换排序：无 → asc → desc → 无（share cycleSortOrder 真源） */
export function nextSortState(
  column: LhTableColumn,
  sortProp: string | undefined,
  sortOrder: LhTableSortOrder | undefined,
): { prop: string | undefined; order: LhTableSortOrder | undefined } {
  const order =
    sortProp === column.prop ? cycleSortOrder(sortOrder) : 'asc'
  return { prop: order ? column.prop : undefined, order }
}

/** 表头格的 grid 定位（多级表头：列起止 + 行起止） */
export function headerCellStyleText(cell: LhTableHeaderCell, align: string): string {
  const columnStart = cell.leafStart + 1
  const columnEnd = columnStart + cell.colspan
  const rowStart = cell.level + 1
  const rowEnd = rowStart + cell.rowspan
  return styleToString({
    'grid-column': columnStart + ' / ' + columnEnd,
    'grid-row': rowStart + ' / ' + rowEnd,
    'text-align': align,
  })
}

/**
 * 全量视图数据（表头 / 表体 / 网格模板 / 虚拟窗口）。
 *
 * 表体管线：filterTableRows（列间 AND、列内 OR）→ sortTableRows（默认比较，
 * sorter 函数 props 端内不接入）→ 虚拟开窗切片。
 */
export function buildTableView(
  props: LhTableProps,
  state: LhTableState,
  filterSeq = 0,
): {
  classes: string[]
  headerRows: LhTableHeaderCellView[][]
  leafColumns: LhTableColumn[]
  gridTemplate: string
  headerStyle: string
  gridRowStyle: string
  bodyStyle: string
  mpInnerStyle: string
  rows: LhTableBodyRowView[]
  totalHeight: number
  windowStyle: string
  hasRows: boolean
  virtual: boolean
} {
  const headerCells = buildHeaderCells(props.columns)
  const leafColumns = flattenLeafColumns(props.columns)
  const gridTemplate = getGridTemplate(leafColumns)
  // 端上固定列 sticky 剔除（降级登记），偏移仅用于判定边界修饰类
  const stickyOffsets: LhTableCellSticky[] = getStickyOffsets(leafColumns)
  const isLastFixedLeft = (leafIndex: number) =>
    leafColumns[leafIndex + 1]?.fixed !== 'left'
  const isFirstFixedRight = (leafIndex: number) =>
    leafColumns[leafIndex - 1]?.fixed !== 'right'

  // 表头按层级分行（平铺配置只有一行）
  const headerRows: LhTableHeaderCellView[][] = []
  for (const cell of headerCells) {
    const view: LhTableHeaderCellView = {
      key: cell.column.prop + '-' + cell.level,
      label: cell.column.label,
      level: cell.level,
      classes: getTableCellClassNames({
        align: cell.column.align ?? 'left',
        fixed: cell.column.fixed,
        lastFixedLeft: cell.isLeaf && isLastFixedLeft(cell.leafStart),
        firstFixedRight: cell.isLeaf && isFirstFixedRight(cell.leafStart),
      }).join(' '),
      style: headerCellStyleText(cell, cell.column.align ?? 'left'),
      sortable: !!cell.column.sortable,
      sortIcon:
        state.sortProp === cell.column.prop
          ? getSortIcon(state.sortOrder)
          : getSortIcon(undefined),
      sortActive:
        state.sortProp === cell.column.prop && !!state.sortOrder,
      ariaSort: getTableSortAriaText({
        sortOrder: state.sortProp === cell.column.prop ? state.sortOrder : undefined,
        sortable: !!cell.column.sortable,
      }),
      showFilter: cell.isLeaf && !!cell.column.filters?.length,
      filterTriggerId: 'lh-table-filter-' + filterSeq + '-' + cell.column.prop,
      filterActive: (state.filteredValues[cell.column.prop]?.length ?? 0) > 0,
      prop: cell.column.prop,
    }
    ;(headerRows[cell.level] ??= []).push(view)
  }

  // 表体管线：筛选 → 排序 → 虚拟开窗
  const activeFilters = Object.entries(state.filteredValues)
    .filter(([, values]) => values.length > 0)
    .map(([prop, values]) => {
      const column = leafColumns.find((c) => c.prop === prop)
      return column ? { column, values } : null
    })
    .filter((entry): entry is { column: LhTableColumn; values: Array<string | number> } => !!entry)
  const filteredRows = filterTableRows(props.data, activeFilters)
  const sortedRows = sortTableRows(filteredRows, state.sortProp ?? '', state.sortOrder)

  const virtual = isVirtualMode(props)
  const range = computeRange(
    state.scrollTop,
    state.viewportHeight,
    props.rowHeight,
    sortedRows.length,
  )
  const visibleRows = virtual
    ? sortedRows.slice(range.start, range.end)
    : sortedRows

  const rows: LhTableBodyRowView[] = visibleRows.map((row, i) => {
    const rowIndex = virtual ? range.start + i : i
    const cells = leafColumns.map((column, colIndex) => ({
      key: column.prop + '-' + rowIndex,
      text: getCellValue(row, column),
      classes: getTableCellClassNames({
        align: column.align ?? 'left',
        fixed: column.fixed,
        lastFixedLeft: isLastFixedLeft(colIndex),
        firstFixedRight: isFirstFixedRight(colIndex),
      }).join(' '),
      style: styleToString({
        'text-align': column.align ?? 'left',
        ...(stickyOffsets[colIndex].left != null
          ? { left: stickyOffsets[colIndex].left + 'px' }
          : {}),
        ...(stickyOffsets[colIndex].right != null
          ? { right: stickyOffsets[colIndex].right + 'px' }
          : {}),
      }),
    }))
    return {
      key: rowKeyOf(row, rowIndex, props.rowKey),
      classes: [
        'lh-table__row',
        props.stripe && rowIndex % 2 === 1 ? 'lh-table__row--even' : '',
      ]
        .filter(Boolean)
        .join(' '),
      style: styleToString(
        virtual ? { height: props.rowHeight + 'px' } : {},
      ),
      cells,
    }
  })

  const headerDepth = headerRows.length
  const bodyHeight = normalizeSize(props.height)
  const bodyMaxHeight = normalizeSize(props.maxHeight)
  const mpContentWidth = getMpContentWidth(leafColumns)

  return {
    classes: getTableClassNames({
      stripe: props.stripe,
      border: props.border,
      size: props.size,
      virtual,
    }),
    headerRows,
    leafColumns,
    gridTemplate,
    headerStyle: styleToString({
      'grid-template-columns': gridTemplate,
      'grid-template-rows': 'repeat(' + headerDepth + ', auto)',
    }),
    gridRowStyle: styleToString({ 'grid-template-columns': gridTemplate }),
    bodyStyle: styleToString({
      ...(bodyHeight ? { height: bodyHeight } : {}),
      ...(bodyMaxHeight && !bodyHeight ? { 'max-height': bodyMaxHeight } : {}),
    }),
    mpInnerStyle: styleToString(mpContentWidth ? { width: mpContentWidth } : {}),
    rows,
    totalHeight: range.totalHeight,
    windowStyle: styleToString(
      virtual ? { transform: 'translateY(' + range.offsetY + 'px)' } : {},
    ),
    hasRows: sortedRows.length > 0,
    virtual,
  }
}

/** 筛选面板渲染数据 */
export function buildFilterPanel(
  column: LhTableColumn | null,
  draftValues: Array<string | number>,
) {
  if (!column) return null
  return {
    prop: column.prop,
    multiple: column.filterMultiple !== false,
    options: (column.filters ?? []).map((option) => ({
      key: String(option.value),
      text: option.text,
      value: option.value,
      checked: draftValues.includes(option.value),
      classes: [
        'lh-table__filter-option',
        draftValues.includes(option.value) ? 'lh-table__filter-option--checked' : '',
      ]
        .filter(Boolean)
        .join(' '),
    })),
  }
}

/** 筛选草稿切换（多选） */
export function toggleDraftValue(
  draftValues: Array<string | number>,
  value: string | number,
): Array<string | number> {
  return draftValues.includes(value)
    ? draftValues.filter((v) => v !== value)
    : [...draftValues, value]
}

/** 弹层初始 style */
export function getInitialPopperStyle(): string {
  return styleToString({
    position: 'fixed',
    top: '0',
    left: '0',
    visibility: 'hidden',
    'pointer-events': 'auto',
  })
}

/** 弹层最终 style */
export function buildPopperStyle(top: number, left: number, zIndex: number): string {
  return styleToString({
    position: 'fixed',
    top: Math.round(top) + 'px',
    left: Math.round(left) + 'px',
    visibility: 'visible',
    'pointer-events': 'auto',
    'z-index': String(zIndex),
  })
}

/** 遮罩 style */
export function buildMaskStyle(zIndex: number): string {
  return styleToString({
    position: 'fixed',
    top: '0',
    left: '0',
    width: '100%',
    height: '100%',
    'z-index': String(zIndex),
  })
}

/** 当前面板列（已打开筛选的列） */
export function findFilterColumn(
  columns: LhTableColumn[],
  prop: string | null,
): LhTableColumn | null {
  if (!prop) return null
  const walk = (list: LhTableColumn[]): LhTableColumn | null => {
    for (const column of list) {
      if (column.prop === prop) return column
      if (column.children?.length) {
        const found = walk(column.children)
        if (found) return found
      }
    }
    return null
  }
  return walk(columns)
}

/** share 类型同名再导出：供组件层与使用方引用（真源仍在 share core） */
export type { LhTableColumn, LhTableHeaderCell, LhTableSortOrder }
