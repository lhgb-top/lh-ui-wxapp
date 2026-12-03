/**
 * lh-checkbox-group 组件类型（消费 share core/checkbox 的选中集合语义）
 */
import type { LhComponentSize } from '@lh-ui/share/lib/core/shared/types'

/** Checkbox 分组 Props（与 plus / uniapp 同构）：受控 values 数组 + 组级禁用/尺寸 */
export interface LhCheckboxGroupProps {
  /** 已选值集合（受控；单项点击经 toggle 更新后 change 事件回抛） */
  modelValue: unknown[]
  /** 组级禁用（叠加到每个子项，子项自身 disabled 仍独立生效） */
  disabled: boolean
  /** 组级尺寸（子项统一取组值；与 uniapp 口径一致） */
  size: LhComponentSize
  /** 原生表单名（契约占位，与 uniapp 对齐；小程序无原生 checkbox 提交） */
  name: string
}

export const LH_CHECKBOX_GROUP_DEFAULTS: LhCheckboxGroupProps = {
  modelValue: [],
  disabled: false,
  size: 'medium',
  name: '',
}
