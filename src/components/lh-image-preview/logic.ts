/**
 * lh-image-preview 组件逻辑胶水（引 share core/image-preview 纯函数）
 *
 * 【契约】share `core/image-preview` 是跨端真源：下标换算（loop 取模回绕 /
 * 边界钳制）、开合判定、下标文案、无障碍标签、props 契约归一全在其 logic。
 * 本层只做视图状态映射与 **wx.previewImage 调用参数构建**——wx.previewImage
 * 本身留在组件方法内调用（本层纯函数，便于单测 mock）。
 *
 * 【端内降级】本端为原生 API 薄壳：不渲染遮罩 / swiper / 手势层（share
 * styles 的 .lh-image-preview 是 web 三端自绘形态的遮罩样式，作用于触发器
 * 包裹层会把触发器 fixed 隐藏，故模板不消费该类名；开合态类名仍在
 * data.classes 产出，供使用方 / 联动调试识别）。
 */
import {
  getImagePreviewAria,
  getImagePreviewClassNames,
  getImagePreviewIndexText,
  isPreviewOpen,
  resolveImagePreviewIndex,
  resolveImagePreviewProps,
  LH_IMAGE_PREVIEW_CLOSED,
} from '@lh-ui/share/lib/core/image-preview/logic'
import type { LhImagePreviewProps } from './types'
import type { LhImagePreviewProps as LhImagePreviewShareProps } from '@lh-ui/share/lib/core/image-preview/types'

export type { LhImagePreviewProps } from './types'
export { LH_IMAGE_PREVIEW_DEFAULTS } from './types'
/** 关闭态哨兵（与 share 同源单值，组件方法 / 单测共用） */
export { LH_IMAGE_PREVIEW_CLOSED }

/**
 * 端侧 props → share 契约归一：properties 声明 type: null 的字段
 * （model-value / swipe-duration / min-zoom / max-zoom）允许 null 透传，
 * share 契约为 number | undefined，null 统一转 undefined（share 层 ?? 归一）。
 */
function toShareProps(props: LhImagePreviewProps): LhImagePreviewShareProps {
  const { modelValue, swipeDuration, minZoom, maxZoom, ...rest } = props
  return {
    ...rest,
    modelValue: modelValue ?? undefined,
    swipeDuration: swipeDuration ?? undefined,
    minZoom: minZoom ?? undefined,
    maxZoom: maxZoom ?? undefined,
  }
}

/** open(index?) 未传 index 时的默认起始下标 */
const LH_IMAGE_PREVIEW_OPEN_START = 0

/** wx.previewImage 调用参数（buildOpenParams 纯函数产出） */
export interface LhImagePreviewOpenParams {
  /** 图片地址列表（已过 share 契约归一去空） */
  urls: string[]
  /** 当前展示图片地址（urls[index]） */
  current: string
  /** 归一后的当前下标（回写 modelValue / change 事件用） */
  index: number
}

/** 根视图状态（wxml 绑定；索引签名供 setData 直传） */
export interface LhImagePreviewViewState {
  [key: string]: unknown
  /** 根类名（lh-image-preview [--visible]，share 真源产出；薄壳模板不渲染遮罩，仅作开合态视图字段） */
  classes: string[]
  /** 下标文案（如「1 / 5」；show-index=false 或关闭态为空串） */
  indexText: string
  /** 无障碍标签（未传自定义时兜底「图片预览 第 i / N 张」） */
  ariaLabel: string
  /** 是否打开（modelValue >= 0 且图片列表非空） */
  open: boolean
}

/**
 * 取归一后的当前下标（受控 modelValue 透传，关闭态返回 -1）。
 *
 * onTriggerTap 用：点击触发器时从当前下标续看（已打开则续当前张，
 * 未打开从默认 0 张起）。
 */
export function resolveCurrentIndex(props: LhImagePreviewProps): number {
  return resolveImagePreviewProps(toShareProps(props)).current
}

/**
 * 构建 wx.previewImage 调用参数（纯函数）。
 *
 * index 缺省取 0；经 share resolveImagePreviewIndex 归一（loop 时按总数
 * 取模回绕含负数，否则钳制边界）。空列表守卫：images 为空时返回 null，
 * 由组件方法层告警并放弃打开。
 */
export function buildOpenParams(
  props: LhImagePreviewProps,
  index?: number): LhImagePreviewOpenParams | null {
  const resolved = resolveImagePreviewProps(toShareProps(props))
  const total = resolved.images.length
  if (total <= 0) return null
  const normalized = resolveImagePreviewIndex(
    index ?? LH_IMAGE_PREVIEW_OPEN_START,
    total,
    resolved.loop,
  )
  return {
    urls: resolved.images,
    index: normalized,
    current: resolved.images[normalized],
  }
}

/**
 * 构建根视图状态：开合态类名 / 下标文案 / 无障碍标签 / 开合布尔。
 *
 * 类名与文案由 share getImagePreviewClassNames /
 * getImagePreviewIndexText 真源产出；show-index=false 时文案置空
 * （本端不渲染自绘下标指示，indexText 供使用方 / 联动调试识别）。
 */
export function createLhImagePreviewViewState(props: LhImagePreviewProps): LhImagePreviewViewState {
  const resolved = resolveImagePreviewProps(toShareProps(props))
  const total = resolved.images.length
  const open = isPreviewOpen(resolved.current, total)

  return {
    classes: getImagePreviewClassNames({ visible: open }),
    indexText: resolved.showIndex ? getImagePreviewIndexText(resolved.current, total) : '',
    ariaLabel: getImagePreviewAria(undefined, resolved.current, total),
    open,
  }
}
