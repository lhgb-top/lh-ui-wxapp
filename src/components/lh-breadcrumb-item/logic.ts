/**
 * lh-breadcrumb-item 组件逻辑胶水（引 share core 纯函数）
 *
 * 【契约】与 plus / uniapp 的 BreadcrumbItem props 对齐：to。share 的
 * getBreadcrumbItemClassNames 是类名计算真源。位置参数（index / isLast /
 * isHidden / ellipsisBefore / separator）由父容器 lh-breadcrumb 经
 * relations 下发（无父容器时单链兜底渲染）。
 */
import {
  getBreadcrumbItemAria,
  getBreadcrumbItemClassNames,
} from '@lh-ui/share/lib/core/breadcrumb/logic'

/** breadcrumb-item 组件的属性 */
export interface LhBreadcrumbItemProps {
  /** 跳转页面路径（以 / 开头；非末项时渲染为可点击链接，走 wx.navigateTo） */
  to: string
}

/** 默认值与 plus 的 withDefaults 一致 */
export const LH_BREADCRUMB_ITEM_DEFAULTS: LhBreadcrumbItemProps = {
  to: '',
}

/** 父容器下发的位置参数（无父容器时兜底） */
export interface LhBreadcrumbItemPosition {
  index: number
  isLast: boolean
  isHidden: boolean
  ellipsisBefore: boolean
  separator: string
}

export const LH_BREADCRUMB_ITEM_POSITION_DEFAULTS: LhBreadcrumbItemPosition = {
  index: 0,
  isLast: true,
  isHidden: false,
  ellipsisBefore: false,
  separator: '/',
}

/** 项 class 列表（share 真源 + 位置参数） */
export function getBreadcrumbItemClasses(
  props: LhBreadcrumbItemProps,
  position: LhBreadcrumbItemPosition,
): string[] {
  return getBreadcrumbItemClassNames({
    isLast: position.isLast,
    isLink: Boolean(props.to) && !position.isLast,
  })
}

/**
 * 末项 aria-current 值（share getBreadcrumbItemAria 真源展平）
 *
 * 最后一项标记为当前位置（aria-current="page"）；非末项落空串
 * （WXML 无法条件渲染属性，空值落图以微信开发者工具实测为准，
 * 同 lh-checkbox 登记）。
 */
export function getBreadcrumbItemAriaCurrent(isLast: boolean): string {
  const aria = getBreadcrumbItemAria(isLast)
  return typeof aria['aria-current'] === 'string' ? String(aria['aria-current']) : ''
}
