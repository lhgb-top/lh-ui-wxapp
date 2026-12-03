/**
 * lh-dropdown 组件逻辑胶水（引 share core 纯函数）
 *
 * 【契约】与 plus / uniapp 的 Dropdown props 对齐：trigger / placement /
 * visible（受控）/ disabled / hideOnClick / popperClass / maxHeight。
 * 事件 update:visible / command / visible-change。share 的 getDropdownClass /
 * getDropdownItemClass / getDropdownMenuStyle / LH_DROPDOWN_PLACEMENT_DEFAULT
 * 是真源。
 *
 * 【端内降级（同 uniapp MP 口径）】trigger=hover 降级为点击切换；contextmenu
 * 由 longpress 承载；触发器滚出视口不自动收起（无统一滚动/尺寸变化监听
 * 通道，未移植）；进出过渡不绑定（MP transitionend 不可靠）。
 */
import {
  getDropdownClass,
  getDropdownMenuStyle,
  getDropdownTriggerAria,
  LH_DROPDOWN_PLACEMENT_DEFAULT,
} from '@lh-ui/share/lib/core/dropdown/logic'
import type { LhPlacement } from '@lh-ui/share/lib/core/shared/popper'
import { styleToString } from '../../utils/props'

/** dropdown 组件的属性 */
export interface LhDropdownProps {
  /** 触发方式（hover / focus 端上降级为点击；contextmenu 由 longpress 承载） */
  trigger: 'click' | 'hover' | 'contextmenu'
  /** 弹出方位（share 12 方位） */
  placement: LhPlacement
  /** 是否显示（受控；变化经 update:visible 事件回传） */
  visible: boolean
  /** 禁用 */
  disabled: boolean
  /** 点击菜单项后自动关闭 */
  hideOnClick: boolean
  /** 弹层附加类名 */
  popperClass: string
  /** 菜单最大高度 */
  maxHeight: string | number | undefined
}

/** 默认值与 plus 的 withDefaults 一致 */
export const LH_DROPDOWN_DEFAULTS: LhDropdownProps = {
  trigger: 'click',
  placement: LH_DROPDOWN_PLACEMENT_DEFAULT,
  visible: false,
  disabled: false,
  hideOnClick: true,
  popperClass: '',
  maxHeight: undefined,
}

/** 触发器根 class 列表（share 模板口径：触发器为块名本体） */
export function getDropdownTriggerClasses(popperClass: string): string[] {
  return ['lh-dropdown', ...(popperClass ? [popperClass] : [])]
}

/** 菜单 class 列表（share 真源：__menu + 方位修饰 + popperClass） */
export function getDropdownMenuClasses(
  actualPlacement: LhPlacement,
  popperClass: string,
): string[] {
  return getDropdownClass({ placement: actualPlacement, popperClass: popperClass || undefined })
}

/** 菜单 style（maxHeight → overflow auto，share 真源） */
export function getDropdownMenuStyleText(
  maxHeight: string | number | undefined,
): string {
  const style = getDropdownMenuStyle(maxHeight)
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
 * 触发器的 aria 属性包（share getDropdownTriggerAria 真源展平）
 *
 * aria-expanded（弹出态）+ aria-haspopup="menu" + aria-controls（指向
 * 弹层菜单 id，菜单未渲染时 id 为空串不引用）。菜单容器另挂
 * aria-role="menu"（getDropdownMenuAria 的 role 固定值，模板直绑）。
 */
export interface LhDropdownTriggerAria {
  expanded: boolean
  haspopup: string
  controls: string
}

export function getDropdownTriggerAriaAttrs(
  visible: boolean,
  menuId?: string,
): LhDropdownTriggerAria {
  const aria = getDropdownTriggerAria(visible, menuId)
  return {
    expanded: aria['aria-expanded'] === true,
    haspopup: typeof aria['aria-haspopup'] === 'string' ? String(aria['aria-haspopup']) : '',
    controls: typeof aria['aria-controls'] === 'string' ? String(aria['aria-controls']) : '',
  }
}
