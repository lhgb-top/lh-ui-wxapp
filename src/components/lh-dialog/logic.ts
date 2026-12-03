/**
 * lh-dialog 组件逻辑胶水（引 share core 纯函数）
 *
 * 【契约】与各端 Dialog props 对齐：visible / title / width / top / lockScroll /
 * closeOnClickModal / closeOnPressEscape；事件 close / open。
 * share 的 canClose / getDialogStyle / getDialogPopperClass 是行为与样式真源。
 * 小程序无 ESC 键，closeOnPressEscape 在端上被忽略（build-styles 同样无
 * prefers 媒体查询），canClose 仍按契约返回布尔值。
 */
import {
  canClose,
  getDialogAria,
  getDialogPopperClass,
  getDialogStyle,
} from '@lh-ui/share/lib/core/dialog/logic'
import type { LhDialogState } from '@lh-ui/share/lib/core/dialog/types'

export interface LhDialogProps {
  visible: boolean
  title: string
  width: string | number | undefined
  top: string | undefined
  lockScroll: boolean
  closeOnClickModal: boolean
  closeOnPressEscape: boolean
  position: string | undefined
  zIndex: number | undefined
}

export const LH_DIALOG_DEFAULTS: LhDialogProps = {
  visible: false,
  title: '',
  width: undefined,
  top: undefined,
  lockScroll: true,
  closeOnClickModal: true,
  closeOnPressEscape: true,
  position: 'center',
  zIndex: undefined,
}

/** 弹层 class 列表（share getDialogPopperClass 真源） */
export function getDialogClasses(props: LhDialogProps): string[] {
  return getDialogPopperClass(toDialogState(props))
}

/** 弹层内联样式（share getDialogStyle 真源：top / zIndex / position） */
export function getDialogContentStyle(
  props: LhDialogProps,
): string {
  const style = getDialogStyle({
    top: props.top,
    zIndex: props.zIndex,
    position: props.position as LhDialogState['position'],
  })
  if (props.width !== undefined && props.width !== '') {
    style.width = typeof props.width === 'number' ? `${props.width}px` : String(props.width)
  }
  return Object.entries(style)
    .map(([key, value]) => `${key}: ${value};`)
    .join(' ')
}

/** 端侧 props → share LhDialogState */
function toDialogState(props: LhDialogProps): LhDialogState {
  return {
    visible: props.visible,
    lockScroll: props.lockScroll,
    closeOnClickModal: props.closeOnClickModal,
    closeOnPressEscape: props.closeOnPressEscape,
    width: props.width,
    top: props.top,
    zIndex: props.zIndex,
    position: props.position as LhDialogState['position'],
  }
}

/** 是否允许以 reason 关闭（share canClose 真源） */
export function canDialogClose(props: LhDialogProps, reason: 'modalClick' | 'escape'): boolean {
  return canClose(
    { closeOnClickModal: props.closeOnClickModal, closeOnPressEscape: props.closeOnPressEscape },
    reason,
  )
}

/**
 * 对话框容器的 aria 属性包（share getDialogAria 真源展平）
 *
 * role="dialog" + aria-modal；标题存在时挂 aria-labelledby（端上无跨节点
 * id 引用的稳定保证，仅落 label 兜底，见 getDialogAria 不传 titleId 的口径）。
 * 【登记】aria-label 取 title（与模板内联标题文字一致），title 为空时空串
 * 落图，读屏回退 body 内容的表现以微信开发者工具实测为准。
 */
export interface LhDialogAria {
  role: string
  modal: boolean
  label: string
}

export function getDialogAriaAttrs(props: LhDialogProps): LhDialogAria {
  const aria = getDialogAria()
  return {
    role: String(aria.role ?? 'dialog'),
    modal: aria['aria-modal'] === true,
    label: props.title,
  }
}
