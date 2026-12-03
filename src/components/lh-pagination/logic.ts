/**
 * lh-pagination 组件逻辑胶水（引 share core 纯函数）
 *
 * 【契约】与 plus / uniapp 的 Pagination props 对齐：total / pageSize /
 * current（受控）/ pageSizes / showTotal / showSizeChanger / showJumper /
 * simple / disabled；事件 update:current / update:page-size / change /
 * size-change。share 的 getPageCount / clampPage / getPaginationRange /
 * formatMessage 是真源。
 *
 * 【端内差异】文案（total / 前后页 / 前往 / 每页条数）走 share locales
 * （utils/locale.ts 通路，config-provider 的 locale 注入联动 lhlocale，
 * 语言变更由组件订阅重渲染）。提交时机与 uniapp 端一致：
 * 跳页输入「编辑草稿 + confirm/blur 一次性提交」，空串或非法数字不跳页。
 */
import {
  clampPage,
  getPageCount,
  getPaginationItemAria,
  getPaginationRange,
} from '@lh-ui/share/lib/core/pagination/logic'
import { getLhText, getLhTextParams } from '../../utils/locale'

/** pagination 组件的属性 */
export interface LhPaginationProps {
  /** 总条数 */
  total: number
  /** 每页条数 */
  pageSize: number
  /** 当前页（受控；变化经 update:current 事件回传） */
  current: number
  /** 可选每页条数 */
  pageSizes: number[]
  /** 展示总条数 */
  showTotal: boolean
  /** 展示条数切换（picker） */
  showSizeChanger: boolean
  /** 展示跳页输入 */
  showJumper: boolean
  /** 简洁模式 */
  simple: boolean
  /** 禁用 */
  disabled: boolean
}

/** 默认值与 plus 的 withDefaults 一致 */
export const LH_PAGINATION_DEFAULTS: LhPaginationProps = {
  total: 0,
  pageSize: 10,
  current: 1,
  pageSizes: [10, 20, 30, 40],
  showTotal: false,
  showSizeChanger: false,
  showJumper: false,
  simple: false,
  disabled: false,
}

/** 容器 class 列表 */
export function getPaginationClasses(props: LhPaginationProps): string[] {
  return [
    'lh-pagination',
    `lh-pagination--${props.simple ? 'simple' : 'full'}`,
    ...(props.disabled ? ['lh-pagination--disabled'] : []),
  ]
}

/** 总页数（share 真源） */
export function getPaginationPageCount(props: LhPaginationProps): number {
  return getPageCount(props.total, props.pageSize)
}

/** 页码区间序列（page / ellipsis，share 真源） */
export function getPaginationRangeItems(props: LhPaginationProps): { type: string; page: number }[] {
  return getPaginationRange({
    current: props.current,
    pageCount: getPaginationPageCount(props),
  })
}

/**
 * 页码项的 aria 属性包（share getPaginationItemAria 真源展平）
 *
 * aria-current="page"（当前页）+ aria-label（可达名称，模板取语言包
 * pagination.page「第 {page} 页」，share 负责替换 {page}）。
 */
export interface LhPaginationItemAria {
  current: string
  label: string
}

export function getPaginationItemAriaAttrs(options: {
  page: number
  current: number
  labelTemplate?: string
}): LhPaginationItemAria {
  const aria = getPaginationItemAria(options)
  return {
    current: typeof aria['aria-current'] === 'string' ? String(aria['aria-current']) : '',
    label: typeof aria['aria-label'] === 'string' ? String(aria['aria-label']) : '',
  }
}

/**
 * 页码区间序列（page / ellipsis，share 真源）+ 每项 aria 预计算。
 *
 * page 项附 aria-current（当前页）与 aria-label（语言包 pagination.page
 * 模板，share 替换 {page}）；ellipsis 项为纯展示，不带 aria。
 */
export interface LhPaginationRangeItemView {
  type: string
  page: number
  ariaCurrent: string
  ariaLabel: string
}

export function buildPaginationRangeView(props: LhPaginationProps): LhPaginationRangeItemView[] {
  const labelTemplate = getLhText('pagination.page', '第 {page} 页')
  return getPaginationRange({
    current: props.current,
    pageCount: getPaginationPageCount(props),
  }).map((item) => {
    const aria =
      item.type === 'page'
        ? getPaginationItemAriaAttrs({
            page: item.page,
            current: props.current,
            labelTemplate,
          })
        : { current: '', label: '' }
    return {
      type: item.type,
      page: item.page,
      ariaCurrent: aria.current,
      ariaLabel: aria.label,
    }
  })
}

/** 钳制页码（share 真源） */
export function clampPaginationPage(page: number, props: LhPaginationProps): number {
  return clampPage(page, getPaginationPageCount(props))
}

/** picker 选中下标（当前条数不在选项里时 -1） */
export function getPaginationSizeIndex(props: LhPaginationProps): number {
  return props.pageSizes.indexOf(props.pageSize)
}

/** 总条数文案（share 语言包真源，locale 变更由组件订阅重算；见 utils/locale.ts） */
export function formatPaginationTotal(total: number): string {
  return getLhTextParams('pagination.total', { total }, '共 ' + total + ' 条')
}

/** 条数选项文案（share 语言包真源） */
export function formatPaginationSize(size: number): string {
  return getLhTextParams('pagination.sizeChanger', { size }, size + ' 条/页')
}
