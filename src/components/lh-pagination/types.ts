/**
 * lh-pagination 属性与事件的对外类型（消费 share core pagination 契约）
 */
export type { LhPaginationProps } from './logic'
export {
  clampPaginationPage,
  formatPaginationSize,
  formatPaginationTotal,
  getPaginationClasses,
  getPaginationPageCount,
  getPaginationRangeItems,
  getPaginationSizeIndex,
  LH_PAGINATION_DEFAULTS,
} from './logic'
