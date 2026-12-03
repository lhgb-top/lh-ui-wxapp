/**
 * lh-pull-refresh 组件逻辑胶水（引 share core/pull-refresh 纯函数）
 *
 * scroll-view refresher 形态：状态机与类名 / aria 全部消费 share core；
 * 文案走 share 语言包（lhlocale 单例，config-provider 联动）。
 */
import {
  getPullRefreshAria,
  getPullRefreshClassNames,
  resolvePullState,
} from '@lh-ui/share/lib/core/pull-refresh/logic'
import { getLhText } from '../../utils/locale'
import type { LhPullRefreshProps } from './types'

export type { LhPullRefreshProps } from './types'

/** pull-refresh 视图状态（wxml 绑定；索引签名供 setData 直传） */
export interface LhPullRefreshViewState {
  [key: string]: unknown
  classes: string[]
  ariaLabel: string
  headText: string
  refresherEnabled: boolean
  refresherTriggered: boolean
  /** aria-busy（wxml 绑定需布尔） */
  ariaBusy: boolean
}

export function createLhPullRefreshViewState(
  props: LhPullRefreshProps,
  distance: number,
): LhPullRefreshViewState {
  const state = resolvePullState(props.modelValue, distance, props.headHeight)
  const aria = getPullRefreshAria({ state })
  let headText: string
  if (state === 'loading') headText = props.loadingText || getLhText('pullRefresh.loading', '正在刷新…')
  else if (state === 'loosing') headText = props.loosingText || getLhText('pullRefresh.loosing', '释放即可刷新')
  else if (state === 'success') headText = props.successText || getLhText('pullRefresh.success', '刷新成功')
  else headText = props.pullingText || getLhText('pullRefresh.pulling', '下拉即可刷新')
  return {
    classes: getPullRefreshClassNames(state),
    ariaLabel: aria['aria-label'] ?? '',
    headText,
    refresherEnabled: !props.disabled,
    refresherTriggered: props.modelValue,
    ariaBusy: state === 'loading',
  }
}
