/**
 * lh-affix 组件逻辑胶水（引 share core 纯函数）
 *
 * 【契约】与 plus / uniapp 的 Affix props 对齐：offsetTop / offsetBottom /
 * target / scrollTop；事件 change(fixed)。share 的 isAffixFixed /
 * getAffixFixedStyle / getAffixClassNames 是真源。
 *
 * 【端内机制】uniapp 端经 scrollTop prop 注入 scroll-view 的
 * detail.scrollTop；wxapp 同口径（页面级滚动由使用者经 bindscroll 或
 * onPageScroll 传入）。占位节点按 id 度量（createSelectorQuery，ready
 * 之后），fixed 时量占位、非 fixed 时量自身，避免 fixed 状态下度量自身
 * 造成的反馈死锁。IntersectionObserver 优化路径 MP 不支持，统一走
 * scroll 驱动度量（同 uniapp MP 口径）。
 *
 * 【端内降级】target（H5 滚动容器选择器）MP 端不生效，仅声明对齐 API。
 */
import {
  getAffixClassNames,
  isAffixFixed,
} from '@lh-ui/share/lib/core/affix/logic'
import { styleToString } from '../../utils/props'

/** affix 组件的属性 */
export interface LhAffixProps {
  /** 距顶部偏移（fixed 时的 top） */
  offsetTop: number
  /** 距底部偏移（>0 时走吸底判定，优先于 offsetTop） */
  offsetBottom: number
  /** 滚动容器标记（端上不生效，仅对齐 API） */
  target: string
  /** 滚动高度注入（scroll-view 的 detail.scrollTop，驱动判定） */
  scrollTop: number
}

/** 默认值与 plus 的 withDefaults 一致 */
export const LH_AFFIX_DEFAULTS: LhAffixProps = {
  offsetTop: 0,
  offsetBottom: 0,
  target: '',
  scrollTop: 0,
}

/** 容器 class 列表（share 真源） */
export function getAffixClasses(fixed: boolean): string[] {
  return getAffixClassNames({ fixed })
}

/** 吸附判定（share 真源） */
export function isAffixFixedState(
  rect: { top: number; bottom: number },
  props: LhAffixProps,
  viewportHeight: number,
): boolean {
  return isAffixFixed(rect, props.offsetTop, props.offsetBottom, viewportHeight)
}

/** fixed 时的内联 style（top / bottom / 宽高防坍缩） */
export function getAffixStyle(
  props: LhAffixProps,
  rect: { width: number; height: number },
): string {
  const offset = props.offsetBottom > 0 ? props.offsetBottom : props.offsetTop
  const positionKey = props.offsetBottom > 0 ? 'bottom' : 'top'
  return styleToString({
    [positionKey]: `${offset}px`,
    width: `${rect.width}px`,
    height: `${rect.height}px`,
  })
}

/** 占位节点 style（fixed 时撑住原文档流空间） */
export function getAffixPlaceholderStyle(height: number): string {
  return styleToString({ height: `${height}px` })
}
