/**
 * lh-tabbar 组件类型（消费 share core/tabbar 的契约语义）
 *
 * 应用级底部导航：激活项下标（受控，越界钳制）+ 角标（数字溢出 99+ / 圆点）。
 * 不集成路由（按 DEV-F1 先例，只抛 select + update:model-value，文档给导航
 * 写法）。fixed 默认 true（z-index 1050，高于 navbar 低于 floating-panel），
 * placeholder 缺省 true（占位视图 .lh-tabbar__placeholder 防塌陷）。
 */
import type { LhTabbarItem as LhTabbarShareItem } from '@lh-ui/share/lib/core/tabbar/types'

/** 单个标签项（与 share LhTabbarItem 同构） */
export interface LhTabbarItem {
  /** 标签文案 */
  text: string
  /** 图标名（iconfont 字形名） */
  icon?: string
  /** 激活态图标名（不传则用 icon） */
  activeIcon?: string
  /** 圆点提示（与 badge 互斥：badge 优先） */
  dot?: boolean
  /** 数字角标（>99 显示 99+；dot 为 true 时 badge 优先） */
  badge?: number | true
  /** 禁用该项 */
  disabled?: boolean
}

/** Tabbar Props（与 plus / uniapp 同构；wxapp props 可选即未传） */
export interface LhTabbarProps {
  /** 激活项下标（受控，越界钳制） */
  modelValue?: number | null
  /** 标签项列表 */
  items?: LhTabbarItem[]
  /** 固定底部（默认 true） */
  fixed?: boolean
  /** fixed 时占位防塌陷（默认 true） */
  placeholder?: boolean
  /** 底部安全区留白（默认 true） */
  safeAreaInsetBottom?: boolean
}

/** 默认值（properties 与单测的对齐基准，与 share LH_TABBAR_DEFAULTS 同值） */
export const LH_TABBAR_DEFAULTS: Required<
  Pick<LhTabbarProps, 'modelValue' | 'items' | 'fixed' | 'placeholder' | 'safeAreaInsetBottom'>
> = {
  modelValue: 0,
  items: [],
  fixed: true,
  placeholder: true,
  safeAreaInsetBottom: true,
}

/** 占位高度 px（与 share styles/tabbar 的 $lh-tabbar-height 同值，fixed 占位防塌陷） */
export const LH_TABBAR_HEIGHT = 50

/** 端侧 item → share 契约（防御透传 undefined / null 键） */
export function toShareTabbarItem(item: LhTabbarItem): LhTabbarShareItem {
  return { ...item }
}
