/**
 * lh-checkbox-group 组件逻辑胶水（引 share core/checkbox 纯函数）
 *
 * 【契约】选中集合计算真源在 share：isCheckboxChecked（Object.is 判定）与
 * toggleCheckboxValue（不可变更新）。本层只做组壳类名与 relations 同步协议
 * 的纯函数部分（M-w13）。
 */
import { isCheckboxChecked, toggleCheckboxValue } from '@lh-ui/share/lib/core/checkbox/logic'
import type { LhComponentSize } from '@lh-ui/share/lib/core/shared/types'

export type { LhCheckboxGroupProps } from './types'

/** 组壳类名（share styles/checkbox 的 .lh-checkbox-group 承载组内间距等布局） */
export function getCheckboxGroupClasses(): string[] {
  return ['lh-checkbox-group']
}

/** 判断某值是否在已选集合内（真源 share core） */
export function isValueInGroup(values: unknown[], value: unknown): boolean {
  return isCheckboxChecked(values, value)
}

/** 切换已选集合（不可变更新，真源 share core） */
export function toggleGroupValue(values: unknown[], value: unknown, checked: boolean): unknown[] {
  return toggleCheckboxValue(values, value, checked)
}

/** relations 同步协议的载荷形态（group → 子项 _syncGroupState） */
export interface LhCheckboxGroupSyncPayload {
  values: unknown[]
  disabled: boolean
  size: LhComponentSize
}
