/**
 * lh-progress —— 进度条
 *
 * 结构对齐 share styles/progress（line 形态）：轨道（__bar，高度内联）+
 * 已填充段（__bar-inner，宽度百分比与颜色内联）+ 文字（__text）。
 * circle 形态端上降级为 line，见 logic.ts 端内降级登记。
 */
import type { WxComponentOptions, WxComponentInstance } from '../../types/wx'
import {
  getProgressBarStyle,
  getProgressClasses,
  getProgressText,
  LH_PROGRESS_DEFAULTS,
} from './logic'
import type { LhProgressProps } from './logic'
import { normalizePropsKeys } from '../../utils/props'

/** 组件实例（追加本组件自定义方法） */
interface LhProgressInstance extends WxComponentInstance {
  buildViewState(props: LhProgressProps): Record<string, unknown>
}

export function createLhProgressOptions(): WxComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      percentage: { type: Number, value: LH_PROGRESS_DEFAULTS.percentage },
      type: { type: String, value: LH_PROGRESS_DEFAULTS.type },
      status: { type: String, value: LH_PROGRESS_DEFAULTS.status },
      color: { type: String, value: LH_PROGRESS_DEFAULTS.color },
      'stroke-width': { type: Number, value: LH_PROGRESS_DEFAULTS.strokeWidth },
      width: { type: Number, value: LH_PROGRESS_DEFAULTS.width },
      'show-text': { type: Boolean, value: LH_PROGRESS_DEFAULTS.showText },
    },

    data: {
      classes: [] as string[],
      text: '',
      barStyle: '',
      barHeight: LH_PROGRESS_DEFAULTS.strokeWidth,
    },

    observers: {
      'percentage, type, status, color, stroke-width, show-text': function (this: LhProgressInstance) {
        this.setData(
          this.buildViewState(normalizePropsKeys(this.properties) as unknown as LhProgressProps),
        )
      },
    },

    lifetimes: {
      attached(this: LhProgressInstance) {
        this.setData(
          this.buildViewState(normalizePropsKeys(this.properties) as unknown as LhProgressProps),
        )
      },
    },

    methods: {
      buildViewState(props: LhProgressProps) {
        return {
          classes: getProgressClasses(props),
          text: getProgressText(props),
          barStyle: getProgressBarStyle(props),
          barHeight: props.strokeWidth,
        }
      },
    },
  }
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhProgressOptions())
}
