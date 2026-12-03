/**
 * lh-backtop 组件逻辑胶水（引 share core 纯函数）
 *
 * 【契约】与 plus / uniapp 的 BackTop props 对齐：target / scrollTop /
 * visibilityHeight / right / bottom / smooth。事件 click / scrollend /
 * update:scrollTop。share 的 getBackTopClassNames / isBackTopVisible /
 * LH_BACKTOP_VISIBILITY_HEIGHT_DEFAULT / LH_BACKTOP_SCROLLEND_DELAY 真源。
 * backtop core 的 resolveScrollTarget / getScrollTop / backToTop /
 * supportsScrollEnd 是 DOM 依赖函数，端上不引（见 lh-backtop.ts）。
 *
 * 【端内机制】显隐经 scrollTop prop 注入；点击回顶先抛 update:scrollTop(0)
 * （使用者绑 scroll-view 的 scroll-top），未传 target 时 wx.pageScrollTo
 * 兜底；scrollend 为滚动停止后 150ms 防抖（core 常量）。显隐过渡刻意
 * 不用框架 transition（MP 不可靠），改阶段类 + setTimeout 对齐时长
 * （同 uniapp 端口径）。
 */
import {
  getBackTopClassNames,
  isBackTopVisible,
  LH_BACKTOP_SCROLLEND_DELAY,
  LH_BACKTOP_VISIBILITY_HEIGHT_DEFAULT,
} from '@lh-ui/share/lib/core/backtop/logic'
import { getLhText } from '../../utils/locale'
import { styleToString } from '../../utils/props'

/** backtop 组件的属性 */
export interface LhBackTopProps {
  /** 锚定 scroll-view 标记（传了即走事件契约，不传走页面级滚动） */
  target: string
  /** 滚动高度注入（显隐驱动） */
  scrollTop: number
  /** 显示阈值（scrollTop 超过即显示） */
  visibilityHeight: number
  /** 距右距离 px */
  right: number
  /** 距下距离 px */
  bottom: number
  /** 平滑滚动 */
  smooth: boolean
}

/** 默认值与 plus 的 withDefaults 一致 */
export const LH_BACKTOP_DEFAULTS: LhBackTopProps = {
  target: '',
  scrollTop: 0,
  visibilityHeight: LH_BACKTOP_VISIBILITY_HEIGHT_DEFAULT,
  right: 40,
  bottom: 40,
  smooth: true,
}

/** 可见性判定（share 真源） */
export function isBackTopVisibleState(scrollTop: number, visibilityHeight: number): boolean {
  return isBackTopVisible(scrollTop, visibilityHeight)
}

/** 容器 class 列表（share 修饰类 + 端内过渡阶段类） */
export function getBackTopClasses(visible: boolean, phase: string): string[] {
  const shown = visible || phase !== 'hidden'
  const phaseClasses: string[] = []
  if (phase === 'enter') phaseClasses.push('lh-backtop-fade-enter-active', 'lh-backtop-fade-enter-from')
  if (phase === 'visible') phaseClasses.push('lh-backtop-fade-enter-active')
  if (phase === 'leave') phaseClasses.push('lh-backtop-fade-leave-active', 'lh-backtop-fade-leave-to')
  return [...getBackTopClassNames({ visible: shown }), ...phaseClasses]
}

/** 定位 style（right / bottom 内联） */
export function getBackTopStyle(props: LhBackTopProps): string {
  return styleToString({ right: `${props.right}px`, bottom: `${props.bottom}px` })
}

/** 过渡时长（与 share scss 对齐） */
export const LH_BACKTOP_TRANSITION_MS = 250

/**
 * 可达名称（share locales backtop.label 真源，兜底「返回顶部」）
 *
 * share core 无 backtop 专属 aria 函数，端侧按 uniapp 端同构口径：
 * 容器落 role="button" + aria-label（locales 未命中回退中文兜底）。
 */
export function getBackTopAriaLabel(): string {
  return getLhText('backtop.label', '返回顶部')
}

export { LH_BACKTOP_SCROLLEND_DELAY }
