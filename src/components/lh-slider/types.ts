/**
 * lh-slider 属性与事件的对外类型（消费 share core slider 契约）
 */
export type { LhSliderProps } from './logic'
export {
  clampSliderValue,
  getSliderClasses,
  getSliderFillRange,
  getSliderMarks,
  getSliderPercents,
  normalizeSliderValue,
  LH_SLIDER_DEFAULTS,
  valueFromTouch,
} from './logic'
export type { LhSliderMark, LhSliderState } from '@lh-ui/share/lib/core/slider/types'
