/**
 * lh-spinner 组件逻辑胶水（引 share core 纯函数）
 *
 * 【契约】与 plus / uniapp 的 Spinner props 对齐：size / color。share 的
 * getSpinnerClassNames 是类名计算真源，LH_SPINNER_SIZE_PX 是尺寸→直径映射真源。
 *
 * 【端内实现（与 uniapp 小程序端一致）】小程序模板不支持 SVG，采用
 * view + border 三边着色圆环（.lh-spinner__ring，约四分之三弧，与 plus 的
 * stroke-dasharray 90 40 ≈ 72% 弧视觉同构）。ring 的样式与旋转关键帧在
 * share 样式源的 H3 分支里（uniapp SFC 内联），wxapp 由 build-styles.mjs
 * 构建期内联补丁注入（AGENTS.md 红线 2 例外登记）。
 *
 * 【端内差异】uniapp 经 vue 响应式直接绑 class 列表，本端经 observers 派生；
 * aria-hidden 在小程序 view 上支持度未实测，本端不写。
 */
import { getSpinnerClassNames } from '@lh-ui/share/lib/core/spinner/logic'
import { LH_SPINNER_SIZE_PX } from '@lh-ui/share/lib/core/spinner/types'
import type { LhSpinnerSize } from '@lh-ui/share/lib/core/spinner/types'
import { styleToString } from '../../utils/props'

/** spinner 组件的属性 */
export interface LhSpinnerProps {
  /** 尺寸（mini / small / medium / large / x-large） */
  size: LhSpinnerSize
  /** 颜色（走根节点 color 内联，ring 以 currentColor 继承；空串跟随文本色） */
  color: string
}

/** 默认值与 plus 的 withDefaults 一致 */
export const LH_SPINNER_DEFAULTS: LhSpinnerProps = {
  size: 'medium',
  color: '',
}

/** 计算 class 列表 */
export function getSpinnerClasses(props: LhSpinnerProps): string[] {
  return getSpinnerClassNames({ size: props.size })
}

/** 尺寸 → 直径 px（share 映射真源；非法值回退 medium） */
export function getSpinnerSizePx(size: string): number {
  return LH_SPINNER_SIZE_PX[size as LhSpinnerSize] ?? LH_SPINNER_SIZE_PX.medium
}

/** 根节点内联 style（直径 px + 可选 color） */
export function getSpinnerRootStyle(props: LhSpinnerProps): string {
  const px = getSpinnerSizePx(props.size)
  return styleToString(
    props.color
      ? { width: `${px}px`, height: `${px}px`, color: props.color }
      : { width: `${px}px`, height: `${px}px` },
  )
}

/** ring 描边宽度：直径的 10%（与 uniapp 小程序端同构） */
export function getSpinnerRingBorderWidth(props: LhSpinnerProps): number {
  return Math.max(2, Math.round(getSpinnerSizePx(props.size) * 0.1))
}
