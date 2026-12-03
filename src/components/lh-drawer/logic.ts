/**
 * lh-drawer 组件逻辑胶水（引 share core 纯函数）
 *
 * 【契约】与 plus / uniapp 的 Drawer props 对齐：modelValue / direction /
 * size / title / maskClosable / showClose / lockScroll / closeOnEsc。
 * 事件 update:model-value / open / close。share 的 normalizeDrawerSize /
 * getDrawerPanelStyle / getDrawerClass / canDrawerClose 是真源。
 *
 * 【端内机制】根节点全屏 fixed（share scss 承载层级），弹层承载走
 * lh-root-portal（MP 无 DOM teleport）。进出过渡手工复刻框架 Transition
 * 类名时序：phase 状态机（idle / enter-from / enter / leave）+ setTimeout
 * 对齐 SCSS 时长（MP transitionend 不可靠，同 uniapp 口径）。
 * shouldDrawerTrapFocus 焦点语义端上不接入。
 */
import {
  canDrawerClose,
  getDrawerAria,
  getDrawerClass,
  getDrawerPanelStyle,
  normalizeDrawerSize,
} from '@lh-ui/share/lib/core/drawer/logic'
import type { LhDrawerDirection } from '@lh-ui/share/lib/core/drawer/types'
import { styleToString } from '../../utils/props'

/** drawer 组件的属性 */
export interface LhDrawerProps {
  /** 是否显示（受控，变化经 update:model-value 事件回传） */
  modelValue: boolean
  /** 标题 */
  title: string
  /** 推出方向 */
  direction: LhDrawerDirection
  /** 面板尺寸（左右为宽，上下为高；数字转 px） */
  size: string | number
  /** 点击遮罩关闭（uniapp 端默认 true，与 share 的 ?? false 不同——按 UI 层覆盖） */
  maskClosable: boolean
  /** 显示关闭按钮 */
  showClose: boolean
  /** 锁定滚动穿透（遮罩与面板 catchtouchmove 拦截） */
  lockScroll: boolean
  /** ESC 关闭（端上无 ESC，声明但忽略） */
  closeOnEsc: boolean
}

/** 默认值与 plus / uniapp 的 withDefaults 一致（maskClosable 取 UI 层 true） */
export const LH_DRAWER_DEFAULTS: LhDrawerProps = {
  modelValue: false,
  title: '',
  direction: 'right',
  size: '30%',
  maskClosable: true,
  showClose: true,
  lockScroll: true,
  closeOnEsc: true,
}

/** 容器 class 列表（share 真源 + 端内过渡阶段类） */
export function getDrawerClasses(
  props: LhDrawerProps,
  phase: string,
): string[] {
  const phaseClasses: string[] = []
  if (phase === 'enter-from') {
    phaseClasses.push('lh-drawer-fade-enter-active', 'lh-drawer-fade-enter-from')
  } else if (phase === 'enter') {
    phaseClasses.push('lh-drawer-fade-enter-active')
  } else if (phase === 'leave') {
    phaseClasses.push('lh-drawer-fade-leave-active', 'lh-drawer-fade-leave-to')
  }
  return [...getDrawerClass({ direction: props.direction }), ...phaseClasses]
}

/** 面板内联 style（尺寸，share 真源） */
export function getDrawerPanelStyleText(props: LhDrawerProps): string {
  const style = getDrawerPanelStyle(props.direction, normalizeDrawerSize(props.size))
  return styleToString(style as Record<string, string>)
}

/** 是否可关闭（share 真源） */
export function canDrawerCloseBy(
  props: LhDrawerProps,
  reason: 'maskClick' | 'escape',
): boolean {
  return canDrawerClose(
    { maskClosable: props.maskClosable, closeOnEsc: props.closeOnEsc },
    reason,
  )
}

/**
 * 抽屉面板的 aria 属性包（share getDrawerAria 真源展平）
 *
 * role="dialog" + aria-modal；可达名称取 title（与面板头内联标题文字一致），
 * title 为空时空串落图，读屏回退 body 内容的表现以微信开发者工具实测为准。
 */
export interface LhDrawerAria {
  role: string
  modal: boolean
  label: string
}

export function getDrawerAriaAttrs(props: LhDrawerProps): LhDrawerAria {
  const aria = getDrawerAria()
  return {
    role: String(aria.role ?? 'dialog'),
    modal: aria['aria-modal'] === true,
    label: props.title,
  }
}

/** 过渡时长（与 share scss 的 fade 时长对齐） */
export const LH_DRAWER_TRANSITION_MS = 300
