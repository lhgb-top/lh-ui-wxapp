/**
 * lh-navbar 组件类型（消费 share core/navbar 的契约语义）
 *
 * API 与原生血脉 D17 的 navbar 对齐：标题 + 左 / 右操作（文字与图标可同显）、
 * 底部分隔线（bordered 默认 true）、fixed 固定顶部（placeholder 默认跟随 fixed，
 * 由 share resolveNavbarProps 归一）。高度令牌（44px）在 share styles/navbar
 * 声明，占位高度由本仓 LH_NAVBAR_HEIGHT 同值镜像（占位视图在 wxml 渲染）。
 */
import type { LhNavbarProps as LhNavbarShareProps } from '@lh-ui/share/lib/core/navbar/types'

/** Navbar Props（与 plus / uniapp 同构；wxapp props 可选即未传） */
export interface LhNavbarProps {
  /** 中间标题 */
  title?: string
  /** 左侧按钮文字（与 leftIcon 可同显） */
  leftText?: string
  /** 左侧图标名（iconfont 字形名） */
  leftIcon?: string
  /** 右侧按钮文字（与 rightIcon 可同显） */
  rightText?: string
  /** 右侧图标名（iconfont 字形名） */
  rightIcon?: string
  /** 底部分隔线（默认 true，对齐 share LH_NAVBAR_DEFAULTS） */
  bordered?: boolean
  /** 固定顶部 */
  fixed?: boolean
  /** fixed 时占位防塌陷（默认同 fixed；null = 未传走 share 归一） */
  placeholder?: boolean | null
}

/**
 * 默认值（properties 与单测的对齐基准，与 share LH_NAVBAR_DEFAULTS
 * 同值——placeholder 声明允许 null 透传，缺省归一在 share 层）。
 */
export const LH_NAVBAR_DEFAULTS: Required<Omit<LhNavbarProps, 'placeholder'>> = {
  title: '',
  leftText: '',
  leftIcon: '',
  rightText: '',
  rightIcon: '',
  bordered: true,
  fixed: false,
}

/** 占位高度 px（与 share styles/navbar 的 $lh-navbar-height 同值，fixed 占位防塌陷） */
export const LH_NAVBAR_HEIGHT = 44

/** 端侧 props → share 契约（null placeholder 归一为 undefined，走 share ?? fixed） */
export function toShareNavbarProps(props: LhNavbarProps): LhNavbarShareProps {
  const { placeholder, ...rest } = props
  return { ...rest, placeholder: placeholder ?? undefined }
}
