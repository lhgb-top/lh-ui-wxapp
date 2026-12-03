/**
 * lh-popconfirm 组件逻辑胶水（引 share core 纯函数）
 *
 * 【契约】与 plus / uniapp 的 Popconfirm props 对齐：type / placement /
 * trigger / visible（受控）/ disabled / showIcon / confirmText / cancelText /
 * showAfter / hideAfter。事件 update:visible / confirm / cancel / show / hide。
 * share 的 getPopconfirmIconName / getPopconfirmClass 是真源；getDefaultDelay
 * 因与 popover / tooltip 同名，core 侧未 star 聚合导出，端内按需自引。
 *
 * 【端内降级（同 uniapp MP 口径）】trigger=hover / focus 降级为点击切换；
 * 显隐延迟仅 H5 hover/focus 生效，click / manual 立即响应；遮罩点击关闭
 * 但不发 cancel；Esc = 取消（端上无键盘，方法留空体）；进出过渡不绑定。
 */
import {
  getPopconfirmClass,
  getPopconfirmIconName,
  getPopconfirmPopperAria,
  getPopconfirmTriggerAria,
} from '@lh-ui/share/lib/core/popconfirm/logic'
import type { LhPlacement } from '@lh-ui/share/lib/core/shared/popper'
import { styleToString } from '../../utils/props'

/** popconfirm 组件的属性 */
export interface LhPopconfirmProps {
  /** 标题（确认内容） */
  title: string
  /** 语义类型 */
  type: 'info' | 'warning' | 'danger'
  /** 弹出方位（share 12 方位） */
  placement: LhPlacement
  /** 触发方式（hover / focus 端上降级为点击） */
  trigger: 'click' | 'hover' | 'focus' | 'manual'
  /** 是否显示（受控，变化经 update:visible 事件回传） */
  visible: boolean
  /** 禁用 */
  disabled: boolean
  /** 展示语义图标 */
  showIcon: boolean
  /** 确认按钮文案 */
  confirmText: string
  /** 取消按钮文案 */
  cancelText: string
  /** 弹层附加类名 */
  popperClass: string
}

/** 默认值与 plus / uniapp 的 withDefaults 一致 */
export const LH_POPCONFIRM_DEFAULTS: LhPopconfirmProps = {
  title: '',
  type: 'warning',
  placement: 'top',
  trigger: 'click',
  visible: false,
  disabled: false,
  showIcon: true,
  confirmText: '确定',
  cancelText: '取消',
  popperClass: '',
}

/** 弹层 class 列表（share 真源：__popper + type + 方位修饰） */
export function getPopconfirmClasses(
  props: LhPopconfirmProps,
  actualPlacement: LhPlacement,
): string[] {
  return getPopconfirmClass({
    type: props.type,
    placement: actualPlacement,
    popperClass: props.popperClass || undefined,
  })
}

/** 语义图标名（share 真源） */
export function getPopconfirmIcon(type: 'info' | 'warning' | 'danger'): string {
  return getPopconfirmIconName(type)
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
 * 触发器的 aria 属性包（share getPopconfirmTriggerAria 真源展平）
 *
 * aria-expanded + aria-haspopup="true" + aria-controls（指向气泡 id，
 * 未渲染时空串不引用）。
 */
export interface LhPopconfirmTriggerAria {
  expanded: boolean
  haspopup: string
  controls: string
}

export function getPopconfirmTriggerAriaAttrs(
  visible: boolean,
  popperId?: string,
): LhPopconfirmTriggerAria {
  const aria = getPopconfirmTriggerAria(visible, popperId)
  return {
    expanded: aria['aria-expanded'] === true,
    haspopup: typeof aria['aria-haspopup'] === 'string' ? String(aria['aria-haspopup']) : '',
    controls: typeof aria['aria-controls'] === 'string' ? String(aria['aria-controls']) : '',
  }
}

/**
 * 气泡的 aria 属性包（share getPopconfirmPopperAria 真源展平）
 *
 * role="alertdialog"（确认气泡的警示语义，固定值直绑模板）。
 */
export interface LhPopconfirmPopperAria {
  role: string
}

export function getPopconfirmPopperAriaAttrs(popperId?: string): LhPopconfirmPopperAria {
  const aria = getPopconfirmPopperAria(popperId)
  return {
    role: typeof aria.role === 'string' ? String(aria.role) : 'alertdialog',
  }
}
