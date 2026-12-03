/**
 * lh-collapse-item 组件逻辑胶水（引 share core 纯函数）
 *
 * 【契约】与 plus / uniapp 的 CollapseItem props 对齐（端内可行子集）：
 * title / disabled / name。share 的 getCollapseItemClassNames 是类名真源。
 *
 * 【端内机制】展开态由容器下发（applyCollapseContext）；点击沿父
 * relations 上抛 key 由容器统一切换。未传 name 时回退 relations 序号
 * （同 plus 的 index 默认 name 口径）。
 *
 * 【端内降级登记】
 * - 高度过渡不接入（wx:if 直接开合，箭头旋转类仍落地）
 * - aria：share core 无 collapse 专属 aria 函数，端侧直绑头部
 *   role=button + aria-expanded + aria-disabled，展开区 role=region
 *   （wxml 内联绑定，无需 logic 展平）
 */
import { getCollapseItemClassNames } from '@lh-ui/share/lib/core/collapse/logic'

/** collapse-item 组件的属性（端内可行子集） */
export interface LhCollapseItemProps {
  /** 标题（title 插槽的回退文案） */
  title: string
  /** 禁用（不可切换） */
  disabled: boolean
  /** 唯一键（未传时回退 relations 序号） */
  name: string | number | undefined
}

/** 默认值与 plus / uniapp 的 withDefaults 对齐 */
export const LH_COLLAPSE_ITEM_DEFAULTS: LhCollapseItemProps = {
  title: '',
  disabled: false,
  name: undefined,
}

/** 项 class 列表（share getCollapseItemClassNames 真源） */
export function getCollapseItemClasses(active: boolean, disabled: boolean): string[] {
  return getCollapseItemClassNames({ active, disabled })
}

/** 有效键：name 优先，回退 relations 序号（string 形态） */
export function getCollapseItemKey(
  name: string | number | undefined,
  index: number,
): string | number {
  return name !== undefined && name !== null && name !== '' ? name : String(index)
}
