/**
 * lh-anchor 属性与事件的对外类型（消费 share core anchor 契约）
 */
export type { LhAnchorProps } from './logic'
export {
  getAnchorClasses,
  getAnchorIds,
  getAnchorLinkClasses,
  getFlatAnchorItems,
  LH_ANCHOR_DEFAULTS,
  resolveActiveAnchorId,
} from './logic'
export type { LhAnchorItem, LhFlatAnchorItem } from '@lh-ui/share/lib/core/anchor/types'
