/**
 * lh-radio-group 组件逻辑胶水（引 share core/radio 纯函数）
 *
 * 【契约】选中判定真源 share（isRadioChecked，Object.is 比较）。本层只做
 * 组壳类名与 relations 同步协议的纯函数部分（M-w13）。
 */
import { isRadioChecked } from '@lh-ui/share/lib/core/radio/logic'
import type { LhComponentSize } from '@lh-ui/share/lib/core/shared/types'

export type { LhRadioGroupProps } from './types'

/** 组壳类名（share styles/radio 的 .lh-radio-group） */
export function getRadioGroupClasses(): string[] {
  return ['lh-radio-group']
}

/** 判断某值是否为组当前选中值（真源 share core，Object.is） */
export function isGroupValueSelected(modelValue: unknown, value: unknown): boolean {
  return isRadioChecked({ modelValue, value, checked: false })
}

/** relations 同步协议的载荷形态（group → 子项 _syncGroupState） */
export interface LhRadioGroupSyncPayload {
  modelValue: unknown
  disabled: boolean
  size: LhComponentSize
}
