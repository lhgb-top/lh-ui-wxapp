/**
 * lh-tabbar 组件逻辑胶水（引 share core/tabbar 纯函数）
 *
 * 【契约】share `core/tabbar` 是跨端真源：props 归一（resolveTabbarProps）、
 * items 归一（normalizeTabbarItems）、激活下标钳制（clampTabbarIndex）、
 * 角标格式化（formatTabbarBadge：>99 → 99+、badge=true → 圆点、badge 优先
 * 于 dot）、项级 / 根类名（getTabbarItemClassNames / getTabbarClassNames）、
 * 项级无障碍标签（getTabbarItemAria）、占位高度（tabbarPlaceholderHeight）
 * 全在 share logic。本层只做视图状态映射：端侧 props → 类名 / 激活下标 /
 * 项视图序列 / 占位判定（wxml 无法调函数，由 setData 直传模板渲染）。
 *
 * 【端内差异（登记）】图标渲染为 iconfont 字形类（小程序模板不支持 SVG，
 * 同 lh-icon 口径）；激活态图标在项视图预算（activeIcon 缺省回退 icon）；
 * 占位几何由本端落地（.lh-tabbar__placeholder 视图，高度与 share styles
 * 的 $lh-tabbar-height 同值）；select / update:model-value 事件由组件层
 * triggerEvent 承载（share 不含事件）。
 */
import {
  clampTabbarIndex,
  formatTabbarBadge,
  getTabbarClassNames,
  getTabbarItemAria,
  getTabbarItemClassNames,
  normalizeTabbarItems,
  resolveTabbarProps,
  tabbarPlaceholderHeight,
} from '@lh-ui/share/lib/core/tabbar/logic'
import type { LhTabbarItem, LhTabbarProps } from './types'
import { LH_TABBAR_DEFAULTS, LH_TABBAR_HEIGHT } from './types'

export type { LhTabbarProps, LhTabbarItem } from './types'

/** 项视图（wxml wx:for 消费；raw 回传 select 事件 detail） */
export interface LhTabbarItemView {
  /** 项级类名（lh-tabbar__item [--active] [--disabled]） */
  classes: string[]
  /** 标签文案 */
  text: string
  /** 图标名（激活时优先 activeIcon） */
  icon: string
  /** 角标文案（'dot' 为圆点标记，'' 为不渲染） */
  badge: string
  /** 是否渲染数字角标 */
  showBadge: boolean
  /** 是否渲染圆点 */
  showDot: boolean
  /** 项级无障碍标签（「{text}，第 n 项」，激活项追加「当前」） */
  ariaLabel: string
  /** 是否禁用（点击跳过，--disabled 修饰类置灰） */
  disabled: boolean
  /** 原始项数据（select 事件 detail 回传） */
  raw: LhTabbarItem
}

/** 根视图状态（wxml 绑定；索引签名供 setData 直传） */
export interface LhTabbarViewState {
  [key: string]: unknown
  /** 根类名（lh-tabbar [--fixed] [--safe-area]） */
  classes: string[]
  /** 归一后激活下标（越界钳制） */
  activeIndex: number
  /** 项视图序列 */
  items: LhTabbarItemView[]
  /** 占位视图是否渲染（fixed 且 placeholder） */
  showPlaceholder: boolean
  /** 占位高度 px（fixed 占位防塌陷，非 fixed / placeholder=false 为 0） */
  placeholderHeight: number
}

/**
 * 构建根视图状态：类名 / 激活下标 / 项视图序列 / 占位。
 *
 * 激活下标经 share clampTabbarIndex 钳制（空列表 / 越界 / 负值归零）；
 * 角标经 share formatTabbarBadge 格式化（'dot' 标记拆为圆点视图）；
 * 占位高度经 share tabbarPlaceholderHeight 换算（fixed && placeholder）。
 */
export function createLhTabbarViewState(props: LhTabbarProps): LhTabbarViewState {
  const resolved = resolveTabbarProps({
    ...props,
    modelValue: props.modelValue ?? undefined,
    placeholder: props.placeholder ?? LH_TABBAR_DEFAULTS.placeholder,
  })
  const rawItems = normalizeTabbarItems(props.items)
  const activeIndex = clampTabbarIndex(
    props.modelValue ?? undefined,
    rawItems.length,
  )

  const items: LhTabbarItemView[] = rawItems.map((item, index) => {
    const active = index === activeIndex
    const badge = formatTabbarBadge(item.badge, item.dot)
    return {
      classes: getTabbarItemClassNames({ active, disabled: item.disabled }),
      text: item.text,
      icon: (active ? item.activeIcon || item.icon : item.icon) ?? '',
      badge,
      showBadge: badge !== '' && badge !== 'dot',
      showDot: badge === 'dot',
      ariaLabel: getTabbarItemAria(item, index, active),
      disabled: item.disabled === true,
      raw: item,
    }
  })

  const placeholderHeight = tabbarPlaceholderHeight(
    resolved.fixed,
    resolved.placeholder,
    LH_TABBAR_HEIGHT,
  )

  return {
    classes: getTabbarClassNames({
      fixed: resolved.fixed,
      safeAreaInsetBottom: resolved.safeAreaInsetBottom,
    }),
    activeIndex,
    items,
    showPlaceholder: placeholderHeight > 0,
    placeholderHeight,
  }
}
