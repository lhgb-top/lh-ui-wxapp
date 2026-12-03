/**
 * lh-timeline 组件逻辑胶水（引 share core 纯函数）
 *
 * 【契约】与 plus / uniapp 的 Timeline props 对齐：mode（left / alternate）。
 * share 的 getTimelineClassNames / getTimelineSide 是真源。
 *
 * 【端内机制】uniapp 用 provide/inject 让 item 注册顺序；小程序原生没有
 * provide/inject，本端用 Component relations（type: 'child'）联动：
 * 子节点 link/unlink 时父节点 重算每项的 side（alternate 交替侧）与
 * isLast（末项去轴线），经子组件方法下发。item 也可脱离父容器单独使用
 * （默认 left 侧、非末项）。
 */
import { getTimelineClassNames, getTimelineSide } from '@lh-ui/share/lib/core/timeline/logic'
import type { LhTimelineMode } from '@lh-ui/share/lib/core/timeline/types'

/** timeline 组件的属性 */
export interface LhTimelineProps {
  /** 布局模式（left 左侧时间线 / alternate 左右交替） */
  mode: LhTimelineMode
}

/** 默认值与 plus 的 withDefaults 一致 */
export const LH_TIMELINE_DEFAULTS: LhTimelineProps = {
  mode: 'left',
}

/** 容器 class 列表 */
export function getTimelineClasses(props: LhTimelineProps): string[] {
  return getTimelineClassNames(props.mode)
}

/**
 * 重算全部子项的位置参数：side（alternate 下奇偶交替）、isLast、mode。
 * 返回与序号对齐的参数数组，由父组件经 relations 下发到各子节点。
 */
export function buildTimelineItemPositions(
  count: number,
  mode: LhTimelineMode,
): { side: 'left' | 'right'; isLast: boolean; mode: LhTimelineMode }[] {
  const positions: { side: 'left' | 'right'; isLast: boolean; mode: LhTimelineMode }[] = []
  for (let i = 0; i < count; i += 1) {
    positions.push({
      side: mode === 'alternate' ? getTimelineSide(i) : 'left',
      isLast: i === count - 1,
      mode,
    })
  }
  return positions
}
