/**
 * lh-step 组件逻辑胶水（引 share core 纯函数）
 *
 * 【契约】与 plus / uniapp 的 Step props 对齐：title / description / icon。
 * 状态与位置由父容器 lh-steps 经 relations 下发（无父容器时单步兜底）。
 * 图标回退链：icon prop > finish ✓ / error ✕ > 序号（index + 1）。
 */
import { hasWxRuntime } from '../../utils/measure'
import { getStepAria } from '@lh-ui/share/lib/core/steps/logic'
import type { LhStepStatus } from '@lh-ui/share/lib/core/steps/types'

/** step 组件的属性 */
export interface LhStepProps {
  /** 标题 */
  title: string
  /** 描述文案 */
  description: string
  /** 自定义图标（文本字形/iconfont 名暂用文本占位，无 lh-icon 组件内嵌） */
  icon: string
}

/** 默认值与 plus 的 withDefaults 一致 */
export const LH_STEP_DEFAULTS: LhStepProps = {
  title: '',
  description: '',
  icon: '',
}

/** 父容器下发的位置参数（无父容器时兜底） */
export interface LhStepPosition {
  index: number
  status: string
  isLast: boolean
  clickable: boolean
  direction: string
  lineLast: boolean
}

export const LH_STEP_POSITION_DEFAULTS: LhStepPosition = {
  index: -1,
  status: 'wait',
  isLast: true,
  clickable: false,
  direction: 'horizontal',
  lineLast: false,
}

/** 项展示文本（图标回退链） */
export function getStepDisplayText(index: number, status: string, icon: string): string {
  if (icon) return icon
  if (status === 'finish') return '✓'
  if (status === 'error') return '✕'
  return String(index + 1)
}

/** 是否可度量（非小程序环境跳过自度量） */
export function canMeasureStep(): boolean {
  return hasWxRuntime()
}

/**
 * 步骤项的 aria-current（share getStepAria 真源展平）
 *
 * 进行中的步骤（status=process）输出 aria-current="step"，其余状态
 * 空串落图（share 约定：假值省略，aria-current="false" 多数读屏忽略）。
 */
export function getStepAriaCurrent(status: string): string {
  const aria = getStepAria(status as LhStepStatus)
  return typeof aria['aria-current'] === 'string' ? String(aria['aria-current']) : ''
}
