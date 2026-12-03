/**
 * lh-input-number 属性与事件的对外类型（消费 share core input-number 契约）
 */
export type { LhInputNumberProps } from './logic'
export {
  getInputNumberClasses,
  getInputNumberDisabled,
  getInputNumberDisplay,
  LH_INPUT_NUMBER_DEFAULTS,
  parseInputNumberDraft,
  stepInputNumberValue,
} from './logic'
export type { LhInputNumberState } from '@lh-ui/share/lib/core/input-number/types'
