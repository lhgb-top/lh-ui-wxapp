/**
 * lh-progress 组件逻辑胶水（引 share core 纯函数）
 *
 * 【契约】与 plus / uniapp 的 Progress props 对齐：percentage / type / status /
 * color / strokeWidth / width / showText。share 的 clampPercent / resolveStatus /
 * getProgressClassNames / getProgressColor / formatPercentText 是真源。
 *
 * 【端内降级（与 uniapp 小程序端一致）】type='circle' 降级为 line 渲染——
 * 小程序模板不支持 SVG，circle 的 stroke-dasharray 环无法实现；type 属性保留
 * 声明以对齐 API。width（circle 画布宽度）同理保留声明、line 形态不消费。
 *
 * 【端内差异】color 不支持函数形态（wxml 数据绑定不能传函数），仅接受字符串；
 * format（自定义文字格式化函数）同理不支持，文字固定走 share 的
 * formatPercentText（百分比取整）。aria-value* 属性小程序 view 支持度未实测，
 * 仅根节点写 aria-role="progressbar"。
 */
import {
  clampPercent,
  formatPercentText,
  getProgressClassNames,
  getProgressColor,
  resolveStatus,
} from '@lh-ui/share/lib/core/progress/logic'
import type { LhProgressStatus, LhProgressType } from '@lh-ui/share/lib/core/progress/types'
import { styleToString } from '../../utils/props'

/** progress 组件的属性 */
export interface LhProgressProps {
  /** 进度百分比（0-100，经 clampPercent 钳制） */
  percentage: number
  /** 类型（circle 降级为 line，见端内降级登记） */
  type: LhProgressType
  /** 状态（normal 由 percentage>=100 自动推导为 success） */
  status: LhProgressStatus
  /** 进度条颜色（字符串；函数形态端上不支持） */
  color: string
  /** 线条宽度（line 为高度 px） */
  strokeWidth: number
  /** circle 画布宽度（line 形态不消费，保留声明对齐 API） */
  width: number
  /** 是否展示文字 */
  showText: boolean
}

/** 默认值与 plus 的 withDefaults 一致 */
export const LH_PROGRESS_DEFAULTS: LhProgressProps = {
  percentage: 0,
  type: 'line',
  status: 'normal',
  color: '',
  strokeWidth: 6,
  width: 126,
  showText: true,
}

/** 钳制后的百分比（share 真源） */
export function getClampedPercent(props: LhProgressProps): number {
  return clampPercent(props.percentage)
}

/** 推导最终状态（100 自动 success） */
export function getResolvedStatus(props: LhProgressProps): LhProgressStatus {
  return resolveStatus(getClampedPercent(props), props.status)
}

/** 计算 class 列表（circle 恒按 line 出修饰类，见端内降级登记） */
export function getProgressClasses(props: LhProgressProps): string[] {
  return getProgressClassNames({
    type: 'line',
    status: getResolvedStatus(props),
    showText: props.showText,
    strokeWidth: props.strokeWidth,
    width: props.width,
  })
}

/** 进度条文字（端上固定取整百分比） */
export function getProgressText(props: LhProgressProps): string {
  return formatPercentText(getClampedPercent(props))
}

/** 已填充段的内联 style 字符串（宽度百分比 + 背景色） */
export function getProgressBarStyle(props: LhProgressProps): string {
  const resolved = getResolvedStatus(props)
  const background = getProgressColor(resolved, props.color || undefined, getClampedPercent(props))
  return styleToString({
    width: `${getClampedPercent(props)}%`,
    'background-color': background,
  })
}
