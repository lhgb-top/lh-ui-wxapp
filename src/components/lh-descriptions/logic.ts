/**
 * lh-descriptions 组件逻辑胶水（引 share core 纯函数）
 *
 * 【契约】与 plus / uniapp 的 Descriptions props 对齐：title / column / border /
 * items（label / value / span）。share 的 getDescriptionsClassNames 与
 * buildDescriptionRows（span 归一化行结构）是真源。
 *
 * 【端内差异】uniapp 支持每项的具名作用域插槽（#item-{i}）与 title 插槽；
 * 本端仅支持 title prop 与默认渲染（label/value 文本），小程序无法按序号
 * 动态分发插槽。行布局走内联 flex 百分比（labelBasis = 100/(column*2)%，
 * contentBasis = span*100/column - labelBasis，与 uniapp 同构）。
 */
import {
  buildDescriptionRows,
  getDescriptionsClassNames,
} from '@lh-ui/share/lib/core/descriptions/logic'
import type { LhDescriptionsItem } from '@lh-ui/share/lib/core/descriptions/types'

/** descriptions 组件的属性 */
export interface LhDescriptionsProps {
  /** 标题（列表上方一行） */
  title: string
  /** 每行展示的列数 */
  column: number
  /** 是否展示边框（带边框的表格布局） */
  border: boolean
  /** 条目列表（label / value / span） */
  items: LhDescriptionsItem[]
}

/** 默认值与 plus 的 withDefaults 一致 */
export const LH_DESCRIPTIONS_DEFAULTS: LhDescriptionsProps = {
  title: '',
  column: 3,
  border: false,
  items: [],
}

/** 容器 class 列表 */
export function getDescriptionsClasses(props: LhDescriptionsProps): string[] {
  return getDescriptionsClassNames({ column: props.column, border: props.border })
}

/** 视图层单元格（share 的行结构 + 内联 flex 百分比） */
export interface LhDescriptionsViewCell {
  item: LhDescriptionsItem
  span: number
  /** 内容区 flex 基数百分比（span*100/column - labelBasis） */
  contentBasis: string
}

/** 视图层行（share 的行结构 + 占位基数） */
export interface LhDescriptionsViewRow {
  cells: LhDescriptionsViewCell[]
  /** 行末占位格数（最后一行不满时补位） */
  filler: number
  /** 占位区 flex 基数百分比（filler*100/column） */
  fillerBasis: string
}

/**
 * 把 share 的行结构转成视图层结构（单元格携带内联 flex 基数）。
 * labelBasis 与 contentBasis 的算法与 uniapp 端同构（见文件头登记）。
 */
export function buildDescriptionViewRows(
  props: LhDescriptionsProps,
): LhDescriptionsViewRow[] {
  const column = props.column > 0 ? Math.floor(props.column) : 1
  const labelBasis = 100 / (column * 2)
  return buildDescriptionRows(props.items, column).map((row) => ({
    cells: row.cells.map((cell) => ({
      ...cell,
      contentBasis: `${(cell.span * 100) / column - labelBasis}%`,
    })),
    filler: row.filler,
    fillerBasis: `${(row.filler * 100) / column}%`,
  }))
}

/** 标签列 flex 基数百分比（100/(column*2)%） */
export function getDescriptionsLabelBasis(props: LhDescriptionsProps): string {
  const column = props.column > 0 ? Math.floor(props.column) : 1
  return `${100 / (column * 2)}%`
}
