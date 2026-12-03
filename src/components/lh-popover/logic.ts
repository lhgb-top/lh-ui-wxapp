/**
 * lh-popover 组件逻辑胶水（引 share core 纯函数）
 *
 * 【契约】与 plus / uniapp 的 Popover props 对齐：placement / trigger /
 * width / title / visible（受控）/ disabled / arrow / showAfter / hideAfter。
 * 事件 update:visible / show / hide。share 的 getPopoverClass /
 * getPopoverWidthStyle 是真源。
 *
 * 【端内降级（同 uniapp MP 口径）】trigger=hover / focus 降级为点击切换；
 * 显隐延迟仅 H5 hover/focus 生效；遮罩点击关闭；进出过渡不绑定。
 * `matchTriggerWidth` 选项（下拉框语义，弹层宽度匹配触发器）为 M-w9 的
 * select 铺路。
 */
import {
  getPopoverClass,
  getPopoverPopperAria,
  getPopoverTriggerAria,
  getPopoverWidthStyle,
} from '@lh-ui/share/lib/core/popover/logic'
import type { LhPlacement } from '@lh-ui/share/lib/core/shared/popper'
import { styleToString } from '../../utils/props'

/** popover 组件的属性 */
export interface LhPopoverProps {
  /** 弹出方位（share 12 方位） */
  placement: LhPlacement
  /** 触发方式（hover / focus 端上降级为点击） */
  trigger: 'click' | 'hover' | 'focus' | 'manual'
  /** 弹层宽度（数字转 px） */
  width: string | number | undefined
  /** 标题 */
  title: string
  /** 是否显示（受控，变化经 update:visible 事件回传） */
  visible: boolean
  /** 禁用 */
  disabled: boolean
  /** 显示箭头 */
  arrow: boolean
  /** 弹层附加类名 */
  popperClass: string
  /** 弹层宽度匹配触发器（下拉框语义，端内两帧度量时注入） */
  matchTriggerWidth: boolean
}

/** 默认值与 plus / uniapp 的 withDefaults 一致 */
export const LH_POPOVER_DEFAULTS: LhPopoverProps = {
  placement: 'top',
  trigger: 'click',
  width: undefined,
  title: '',
  visible: false,
  disabled: false,
  arrow: true,
  popperClass: '',
  matchTriggerWidth: false,
}

/** 弹层 class 列表（share 真源：__popper + 方位 + 箭头修饰） */
export function getPopoverClasses(
  props: LhPopoverProps,
  actualPlacement: LhPlacement,
): string[] {
  return getPopoverClass({
    placement: actualPlacement,
    ...(props.arrow ? { arrow: true } : { arrow: false }),
    popperClass: props.popperClass || undefined,
  })
}

/** 弹层宽度 style（share 真源） */
export function getPopoverWidthText(width: string | number | undefined): string {
  if (width === undefined || width === null || width === '') return ''
  const style = getPopoverWidthStyle(width)
  return styleToString(style as Record<string, string>)
}

/** 弹层初始 style（隐藏占位，度量完成后替换） */
export function getInitialPopperStyle(): string {
  return styleToString({
    position: 'fixed',
    top: '0',
    left: '0',
    visibility: 'hidden',
    'pointer-events': 'auto',
  })
}

/** 弹层最终 style（度量结果 + 方位） */
export function buildPopperStyle(top: number, left: number, zIndex: number): string {
  return styleToString({
    position: 'fixed',
    top: `${Math.round(top)}px`,
    left: `${Math.round(left)}px`,
    visibility: 'visible',
    'pointer-events': 'auto',
    'z-index': String(zIndex),
  })
}

/** 遮罩 style（全屏透明，捕获点击用于关闭） */
export function buildMaskStyle(zIndex: number): string {
  return styleToString({
    position: 'fixed',
    top: '0',
    left: '0',
    width: '100%',
    height: '100%',
    'z-index': String(zIndex),
  })
}

/**
 * 触发器的 aria 属性包（share getPopoverTriggerAria 真源展平）
 *
 * aria-expanded + aria-haspopup="true" + aria-controls（指向浮层 id，
 * 未渲染时空串不引用）。
 */
export interface LhPopoverTriggerAria {
  expanded: boolean
  haspopup: string
  controls: string
}

export function getPopoverTriggerAriaAttrs(
  visible: boolean,
  popperId?: string,
): LhPopoverTriggerAria {
  const aria = getPopoverTriggerAria(visible, popperId)
  return {
    expanded: aria['aria-expanded'] === true,
    haspopup: typeof aria['aria-haspopup'] === 'string' ? String(aria['aria-haspopup']) : '',
    controls: typeof aria['aria-controls'] === 'string' ? String(aria['aria-controls']) : '',
  }
}

/**
 * 浮层的 aria 属性包（share getPopoverPopperAria 真源展平）
 *
 * role="dialog" + aria-labelledby（指向标题元素 id，标题未传时空串不引用；
 * 标题节点 id 由模板挂在 __title 上）。
 */
export interface LhPopoverPopperAria {
  role: string
  labelledby: string
}

export function getPopoverPopperAriaAttrs(popperId?: string, titleId?: string): LhPopoverPopperAria {
  const aria = getPopoverPopperAria(popperId, titleId)
  return {
    role: typeof aria.role === 'string' ? String(aria.role) : 'dialog',
    labelledby: typeof aria['aria-labelledby'] === 'string' ? String(aria['aria-labelledby']) : '',
  }
}
