/**
 * lh-navbar 组件逻辑胶水（引 share core/navbar 纯函数）
 *
 * 【契约】share `core/navbar` 是跨端真源：props 归一（resolveNavbarProps：
 * placeholder 默认跟随 fixed）、左 / 右操作存在性判定（hasNavbarLeft /
 * hasNavbarRight）、根类名（getNavbarClassNames：lh-navbar [--fixed]
 * [--borderless]）、无障碍标签（getNavbarAria）全在 share logic。本层
 * 只做视图状态映射：端侧 props → 类名 / 左右渲染判定 / 占位判定 /
 * 无障碍标签（wxml 无法调函数，由 setData 直传模板渲染）。
 *
 * 【端内差异（登记）】fixed 与占位几何由本端落地：fixed 形态 share styles
 * 的 --fixed 修饰类提供 position:fixed + z-index，占位由 wxml 渲染
 * .lh-navbar__placeholder 视图（高度 LH_NAVBAR_HEIGHT = 44px，与 share
 * styles 的 $lh-navbar-height 同值）；triggerEvent 抛 left-click /
 * right-click 由组件层承载（share 不含事件）。
 */
import {
  getNavbarAria,
  getNavbarClassNames,
  hasNavbarLeft,
  hasNavbarRight,
  resolveNavbarProps,
} from '@lh-ui/share/lib/core/navbar/logic'
import type { LhNavbarProps } from './types'
import { LH_NAVBAR_HEIGHT, toShareNavbarProps } from './types'

export type { LhNavbarProps } from './types'

/** 根视图状态（wxml 绑定；索引签名供 setData 直传） */
export interface LhNavbarViewState {
  [key: string]: unknown
  /** 根类名（lh-navbar [--fixed] [--borderless]） */
  classes: string[]
  /** 左侧是否渲染（leftText / leftIcon 任一非空） */
  showLeft: boolean
  /** 右侧是否渲染（rightText / rightIcon 任一非空） */
  showRight: boolean
  /** 占位视图是否渲染（fixed 且 placeholder） */
  showPlaceholder: boolean
  /** 占位高度 px（fixed 占位防塌陷，非 fixed 为 0） */
  placeholderHeight: number
  /** 无障碍标签（title 优先，缺省 'lh-navbar'） */
  ariaLabel: string
}

/**
 * 构建根视图状态：类名 / 左右渲染判定 / 占位 / 无障碍标签。
 *
 * placeholder 缺省跟随 fixed（share resolveNavbarProps 归一）；占位高度
 * 由 LH_NAVBAR_HEIGHT 与 fixed/placeholder 共同决定（非 fixed 或
 * placeholder=false 时为 0，wxml 用 showPlaceholder 门控占位视图）。
 */
export function createLhNavbarViewState(props: LhNavbarProps): LhNavbarViewState {
  const resolved = resolveNavbarProps(toShareNavbarProps(props))
  const showPlaceholder = Boolean(resolved.fixed && resolved.placeholder)
  const shareProps = toShareNavbarProps(props)
  return {
    classes: getNavbarClassNames({ fixed: resolved.fixed, bordered: resolved.bordered }),
    showLeft: hasNavbarLeft(shareProps),
    showRight: hasNavbarRight(shareProps),
    showPlaceholder,
    placeholderHeight: showPlaceholder ? LH_NAVBAR_HEIGHT : 0,
    ariaLabel: getNavbarAria(resolved.title || undefined),
  }
}
