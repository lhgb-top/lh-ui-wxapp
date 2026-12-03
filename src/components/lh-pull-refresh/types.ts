/**
 * lh-pull-refresh 组件类型（消费 share core/pull-refresh 的状态机语义）
 *
 * 平台差异（登记）：本端滚动载体是组件自渲染的 scroll-view（refresher-enabled
 * 系列 prop，不手写手势）；alipay 端无 refresher，降级页面级
 * onPullDownRefresh（登记页面级用法）。
 */

/** 下拉刷新 Props（与 plus / uniapp 同构） */
export interface LhPullRefreshProps {
  /** 刷新中（受控，v-model） */
  modelValue: boolean
  /** 头部高度 / 触发阈值 px（映射 refresher-threshold） */
  headHeight: number
  /** 下拉提示文案（未传走语言包 pullRefresh.pulling） */
  pullingText: string
  /** 释放提示文案（未传走语言包 pullRefresh.loosing） */
  loosingText: string
  /** 刷新中提示文案（未传走语言包 pullRefresh.loading） */
  loadingText: string
  /** 成功提示文案（未传走语言包 pullRefresh.success） */
  successText: string
  /** 禁用下拉 */
  disabled: boolean
}

export const LH_PULL_REFRESH_DEFAULTS: LhPullRefreshProps = {
  modelValue: false,
  headHeight: 50,
  pullingText: '',
  loosingText: '',
  loadingText: '',
  successText: '',
  disabled: false,
}
