/**
 * lh-tooltip 组件逻辑胶水（引 share core 纯函数）
 *
 * 【契约】与 plus / uniapp 的 Tooltip props 对齐：content / placement /
 * trigger / showDelay / hideDelay / maxWidth / disabled。事件 visible-change。
 * share 的 getPopperClassNames 是真源（effect 端内固定 dark，同 uniapp）。
 *
 * 【端内机制】点击 / 长按（touchstart）触发；长按复用点击的显隐守卫
 * （同 uniapp 口径）。触发器根固定 `display: inline-block` 收缩到内容宽度
 * （view 默认 block 撑满整行会让弹层相对整行居中而浮偏）。
 */
import {
  getPopperClassNames,
  getTooltipPopperAria,
  getTooltipTriggerAria,
} from '@lh-ui/share/lib/core/tooltip/logic'
import type { LhPlacement } from '@lh-ui/share/lib/core/shared/popper'
import { styleToString } from '../../utils/props'

/** tooltip 组件的属性 */
export interface LhTooltipProps {
  /** 文案 */
  content: string
  /** 弹出方位（share 12 方位） */
  placement: LhPlacement
  /** 触发方式（端上：click / 长按；hover 降级为点击） */
  trigger: 'hover' | 'click' | 'focus' | 'manual'
  /** 最大宽度（压缩弹层换行） */
  maxWidth: string | number | undefined
  /** 禁用 */
  disabled: boolean
  /** 弹层附加类名 */
  popperClass: string
}

/** 默认值与 plus / uniapp 的 withDefaults 一致（effect 端内固定 dark） */
export const LH_TOOLTIP_DEFAULTS: LhTooltipProps = {
  content: '',
  placement: 'top',
  trigger: 'click',
  maxWidth: undefined,
  disabled: false,
  popperClass: '',
}

/** 弹层 class 列表（share 真源：__popper + dark + 方位） */
export function getTooltipClasses(
  props: LhTooltipProps,
  actualPlacement: LhPlacement,
): string[] {
  return getPopperClassNames({
    effect: 'dark',
    placement: actualPlacement,
  })
}

/** 触发器根 style（inline-block 收缩宽度 + maxWidth） */
export function getTooltipTriggerStyle(maxWidth: string | number | undefined): string {
  if (maxWidth === undefined || maxWidth === null || maxWidth === '') {
    return 'display: inline-block;'
  }
  const px = typeof maxWidth === 'number' ? `${maxWidth}px` : maxWidth
  return styleToString({ display: 'inline-block', 'max-width': px })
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

/** 弹层最终 style（度量结果） */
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
 * 触发器的 aria 属性包（share getTooltipTriggerAria 真源展平）
 *
 * aria-describedby（指向浮层 id）：浮层可见时把提示文案挂到触发元素上，
 * 读屏播报触发器时一并读出提示；浮层未渲染时空串不引用（同 select 的
 * aria-controls 口径）。
 */
export interface LhTooltipTriggerAria {
  describedby: string
}

export function getTooltipTriggerAriaAttrs(tooltipId?: string): LhTooltipTriggerAria {
  const aria = getTooltipTriggerAria(tooltipId)
  return {
    describedby: typeof aria['aria-describedby'] === 'string' ? String(aria['aria-describedby']) : '',
  }
}

/**
 * 浮层的 aria 属性包（share getTooltipPopperAria 真源展平）
 *
 * role="tooltip"（文本提示语义，固定值直绑模板）。
 */
export interface LhTooltipPopperAria {
  role: string
}

export function getTooltipPopperAriaAttrs(tooltipId?: string): LhTooltipPopperAria {
  const aria = getTooltipPopperAria(tooltipId)
  return {
    role: typeof aria.role === 'string' ? String(aria.role) : 'tooltip',
  }
}
