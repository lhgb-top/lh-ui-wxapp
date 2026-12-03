/**
 * lh-steps / lh-step 属性与事件的对外类型（消费 share core steps 契约）
 */
export {
  getStepDisplayText,
  getStepItemClasses,
  getStepItemStatus,
  getStepsClasses,
  getStepsLineLast,
  LH_STEPS_DEFAULTS,
} from './logic'
export type { LhStepsProps } from './logic'
export type {
  LhStepStatus,
  LhStepsDirection,
} from '@lh-ui/share/lib/core/steps/types'
