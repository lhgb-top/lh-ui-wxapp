/**
 * lh-steps 组件逻辑胶水（引 share core 纯函数）
 *
 * 【契约】与 plus / uniapp 的 Steps props 对齐：current（0 起）/ direction /
 * clickable / status（当前步骤的状态覆盖）。事件 update:current / change。
 * share 的 getStepStatus / getStepsClassNames / getStepClassNames /
 * getStepsLineLastIndices 是真源。
 *
 * 【端内机制】uniapp 用 provide/inject + token 注册表；本端用 relations
 * （type: 'child'）联动。横向折行的 `--line-last`（行末项不画连接线）
 * 需要每项的 offsetTop：子组件 ready 后自度量（createSelectorQuery 量
 * 自身根节点）上报，父组件用 share 的 getStepsLineLastIndices 汇总后
 * 回传。度量失败（非小程序环境 / 量不到）时横向降级为不挂 line-last，
 * 纵向不受影响（lineLast = isLast）。
 */
import {
  getStepClassNames,
  getStepStatus,
  getStepsClassNames,
  getStepsLineLastIndices,
} from '@lh-ui/share/lib/core/steps/logic'
import type {
  LhStepStatus,
  LhStepStatusState,
  LhStepsDirection,
} from '@lh-ui/share/lib/core/steps/types'

/** steps 组件的属性 */
export interface LhStepsProps {
  /** 当前步骤序号（0 起） */
  current: number
  /** 展示方向 */
  direction: LhStepsDirection
  /** 步骤是否可点击切换 */
  clickable: boolean
  /** 当前步骤的状态覆盖（process / finish / error / wait） */
  status: LhStepStatus | undefined
}

/** 默认值与 plus 的 withDefaults 一致 */
export const LH_STEPS_DEFAULTS: LhStepsProps = {
  current: 0,
  direction: 'horizontal',
  clickable: false,
  status: undefined,
}

/** 容器 class 列表（share 真源） */
export function getStepsClasses(props: LhStepsProps): string[] {
  return getStepsClassNames(props.direction)
}

/**
 * 计算某项的状态（share 真源；status 覆盖仅作用于当前项）。
 */
export function getStepItemStatus(
  index: number,
  props: LhStepsProps,
): LhStepStatus {
  const isCurrent = index === props.current
  const state: LhStepStatusState = { index, current: props.current }
  if (isCurrent && props.status) state.forced = props.status
  return getStepStatus(state)
}

/** 项 class 列表（share 真源 + 端内 lineLast / clickable） */
export function getStepItemClasses(params: {
  status: LhStepStatus
  clickable: boolean
  lineLast: boolean
}): string[] {
  return getStepClassNames({
    status: params.status,
    clickable: params.clickable,
    ...(params.lineLast ? { lineLast: true } : {}),
  })
}

/** 横向折行行末序号（share 真源；offsets 为各项 offsetTop 序列） */
export function getStepsLineLast(offsets: number[]): number[] {
  return getStepsLineLastIndices(offsets)
}

/** 项的默认图标/序号文本（status 与自定义 icon 的回退） */
export function getStepDisplayText(index: number, status: LhStepStatus, icon: string): string {
  if (icon) return icon
  if (status === 'finish') return '✓'
  if (status === 'error') return '✕'
  return String(index + 1)
}
