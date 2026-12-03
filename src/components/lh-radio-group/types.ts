/**
 * lh-radio-group 组件类型（消费 share core/radio 的单选语义）
 */
import type { LhComponentSize } from '@lh-ui/share/lib/core/shared/types'

/** Radio 分组 Props（与 plus / uniapp 同构）：受控当前值 + 组级禁用/尺寸 */
export interface LhRadioGroupProps {
  /** 当前选中值（受控；子项点击经 toggle 更新后 change 事件回抛） */
  modelValue: unknown
  /** 组级禁用（叠加到每个子项，子项自身 disabled 仍独立生效） */
  disabled: boolean
  /** 组级尺寸（子项统一取组值） */
  size: LhComponentSize
  /** 原生表单名（契约占位，与 uniapp 对齐） */
  name: string
}

export const LH_RADIO_GROUP_DEFAULTS: LhRadioGroupProps = {
  modelValue: undefined,
  disabled: false,
  size: 'medium',
  name: '',
}
