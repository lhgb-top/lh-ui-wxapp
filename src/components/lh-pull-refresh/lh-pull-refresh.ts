/**
 * lh-pull-refresh —— 微信小程序原生 PullRefresh 组件（新组件族批次 1）
 *
 * scroll-view refresher 形态（不手写手势）：refresher-enabled /
 * refresher-triggered 受控映射，bindrefresherrefresh 到顶触发。
 * 平台差异见 types.ts 头注释。
 */
import type { WxComponentOptions, WxComponentInstance } from '../../types/wx'
import { createLhPullRefreshViewState, type LhPullRefreshViewState } from './logic'
import type { LhPullRefreshProps } from './logic'
import { normalizePropsKeys } from '../../utils/props'

/** 组件实例（追加本组件自定义字段与方法） */
interface LhPullRefreshInstance extends WxComponentInstance {
  readProps(): LhPullRefreshProps
  refresh(): void
  onRefresherRefresh(): void
  onRefresherPulling(event: { detail?: { deltaY?: number } }): void
  onRefresherAbort(): void
}

export function createLhPullRefreshOptions(): WxComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      'model-value': { type: Boolean, value: false },
      'head-height': { type: null, value: 50 },
      'pulling-text': { type: String, value: '' },
      'loosing-text': { type: String, value: '' },
      'loading-text': { type: String, value: '' },
      'success-text': { type: String, value: '' },
      disabled: { type: Boolean, value: false },
      'aria-label': { type: String, value: '' },
    },

    data: {
      classes: [] as string[],
      ariaLabel: '',
      ariaBusy: false,
      headText: '',
      refresherEnabled: true,
      refresherTriggered: false,
      distance: 0,
    },

    lifetimes: {
      attached(this: LhPullRefreshInstance) {
        this.refresh()
      },
    },

    observers: {
      'model-value, head-height, pulling-text, loosing-text, loading-text, success-text, disabled, aria-label':
        function (this: LhPullRefreshInstance) {
          this.refresh()
        },
    },

    methods: {
      readProps(this: LhPullRefreshInstance): LhPullRefreshProps {
        return normalizePropsKeys(this.properties) as unknown as LhPullRefreshProps
      },

      refresh(this: LhPullRefreshInstance): void {
        const props = this.readProps()
        const view: LhPullRefreshViewState = createLhPullRefreshViewState(
          props,
          (this.data.distance as number) ?? 0,
        )
        this.setData(view)
      },

      /** scroll-view bindrefresherrefresh：到顶释放触发 */
      onRefresherRefresh(this: LhPullRefreshInstance): void {
        this.triggerEvent('input', { value: true })
        this.triggerEvent('refresh')
      },

      /** bindrefresherpulling：下拉位移驱动头部状态文案 */
      onRefresherPulling(this: LhPullRefreshInstance, event: { detail?: { deltaY?: number } }): void {
        this.setData({ distance: Math.max(0, event.detail?.deltaY ?? 0) })
        this.refresh()
      },

      /** bindrefresherabort / restore：复位位移 */
      onRefresherAbort(this: LhPullRefreshInstance): void {
        this.setData({ distance: 0 })
        this.refresh()
      },
    },
  }
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhPullRefreshOptions())
}
