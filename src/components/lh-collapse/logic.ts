/**
 * lh-collapse 组件逻辑胶水（引 share core 纯函数）
 *
 * 【契约】与 plus / uniapp 的 Collapse props 对齐（端内可行子集）：
 * model-value / accordion / default-active-keys。share 的
 * normalizeActiveKeys / toggleCollapseKey / getCollapseItemClassNames 是真源。
 *
 * 【端内机制】容器经 relations 向 lh-collapse-item 下发 { activeKeys,
 * accordion }；子项点击沿父 relations 上抛 key，容器统一切换并广播。
 * model-value 非空时受控生效（否则走 default-active-keys 初始化的内部
 * 状态，同 lh-tree 的 default-*-keys 口径）。
 *
 * 【端内降级登记】
 * - 展开折叠的高度过渡不接入：share 用 grid-template-rows 0fr/1fr 技巧，
 *   端上直接以 wx:if 开合（无动画），箭头旋转类仍落地
 * - aria：容器仅承载类名 + 默认插槽、无自身交互面，无障碍落图全部在
 *   lh-collapse-item（头部 role=button + aria-expanded + aria-disabled，
 *   展开区 role=region，MP wxml 原生支持 aria-* 属性）
 */
import {
  normalizeActiveKeys,
  toggleCollapseKey,
} from '@lh-ui/share/lib/core/collapse/logic'
import type { LhCollapseKey } from '@lh-ui/share/lib/core/collapse/types'

/** collapse 组件的属性（端内可行子集） */
export interface LhCollapseProps {
  /** 受控激活键（单值或数组；非空时受控生效） */
  modelValue: Array<string | number>
  /** 手风琴（同时只保留一个激活项，允许零开） */
  accordion: boolean
  /** 初始激活键（非受控口径的内部状态初值） */
  defaultActiveKeys: Array<string | number>
}

/** 默认值与 plus / uniapp 的 withDefaults 对齐（端内非受控子集） */
export const LH_COLLAPSE_DEFAULTS: LhCollapseProps = {
  modelValue: [],
  accordion: false,
  defaultActiveKeys: [],
}

/** 容器 class 列表（同 uniapp 口径：基类 + 手风琴修饰） */
export function getCollapseClasses(props: LhCollapseProps): string[] {
  const classes = ['lh-collapse']
  if (props.accordion) classes.push('lh-collapse--accordion')
  return classes
}

/** 归一激活键（share normalizeActiveKeys 真源） */
export function normalizeCollapseKeys(
  value: LhCollapseKey | LhCollapseKey[] | undefined,
): LhCollapseKey[] {
  return normalizeActiveKeys(value)
}

/** 切换激活键（share toggleCollapseKey 真源：手风琴 / 常规两口径） */
export function toggleCollapseActive(
  keys: LhCollapseKey[],
  key: LhCollapseKey,
  accordion: boolean,
): LhCollapseKey[] {
  return toggleCollapseKey(keys, key, accordion)
}
