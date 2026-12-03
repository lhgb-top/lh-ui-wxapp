/**
 * lh-sub-menu 组件逻辑胶水（引 share core 纯函数）
 *
 * 【契约】与 plus / uniapp 的 SubMenu props 对齐：index / title / disabled；
 * 事件 select（冒泡）。share 的 getSubMenuClassNames 是真源。
 *
 * 【端内机制】
 * - 展开形态分两路：纵向未折叠 → 内联面板（CSS 过渡由 share scss 承载）；
 *   横向或折叠 → 飞出面板（root-portal + 两帧异步度量 + 页内透明遮罩，
 *   见 lh-root-portal 基建）。hover 展开仅 H5，本端一律点击切换。
 * - 活跃态（--active，下级选中时）：两阶段计算——容器广播上下文后，
 *   sub-menu 自底向上（先递归子 sub-menu）读取下级 item 的 active 标记。
 * - 祖先链：sub-menu 暴露 menuIndex 字段供下级收集 indexPath。
 */
import { getSubMenuAria, getSubMenuClassNames } from '@lh-ui/share/lib/core/menu/logic'
import { styleToString } from '../../utils/props'

/** sub-menu 组件的属性 */
export interface LhSubMenuProps {
  /** 唯一标识 */
  index: string
  /** 标题（折叠态下仍展示） */
  title: string
  /** 禁用 */
  disabled: boolean
}

/** 默认值与 plus 的 withDefaults 一致 */
export const LH_SUB_MENU_DEFAULTS: LhSubMenuProps = {
  index: '',
  title: '',
  disabled: false,
}

/** 容器下发的上下文（同 lh-menu-item） */
export interface LhMenuContext {
  activeKey: string
  mode: string
  collapse: boolean
  openeds: string[]
}

export const LH_SUB_MENU_CONTEXT_DEFAULTS: LhMenuContext = {
  activeKey: '',
  mode: 'vertical',
  collapse: false,
  openeds: [],
}

/** 是否走飞出面板（横向或折叠） */
export function usePopperPanel(context: LhMenuContext): boolean {
  return context.mode === 'horizontal' || context.collapse
}

/** 项 class 列表（share 真源 + 端内 active / opened） */
export function getSubMenuClasses(
  active: boolean,
  disabled: boolean,
  opened: boolean,
): string[] {
  return getSubMenuClassNames({ active, disabled, opened })
}

/**
 * 子菜单标题的 aria 属性包（share getSubMenuAria 真源展平）
 *
 * role="menuitem" + aria-expanded（内联展开态与飞出面板打开态取或）；
 * 禁用时输出 aria-disabled（share 契约：假值省略，端侧展平为布尔）。
 * aria-controls 不落图：内联面板无端侧 id，飞出面板 id 与内联不同源，
 * 引用失效 id 反而干扰读屏（登记简化）。
 */
export interface LhSubMenuTitleAria {
  role: string
  expanded: boolean
  disabled: boolean
}

export function getSubMenuTitleAria(opened: boolean, disabled: boolean): LhSubMenuTitleAria {
  const aria = getSubMenuAria({ opened, disabled })
  return {
    role: String(aria.role ?? 'menuitem'),
    expanded: aria['aria-expanded'] === true,
    disabled: aria['aria-disabled'] === true,
  }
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

/** 弹层最终 style（度量结果 + share computePosition 产出的方位） */
export function buildPopperStyle(
  top: number,
  left: number,
  zIndex: number,
): string {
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
