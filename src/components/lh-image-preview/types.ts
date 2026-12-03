/**
 * lh-image-preview 组件类型（消费 share core/image-preview 的契约语义）
 *
 * 平台差异（登记）：本端降级为 **wx.previewImage 原生 API 薄壳**——
 * web 三端自绘（portal + 手势）的形态不在本端交付，组件只提供 API 面
 * 同构的 props / 事件 / 方法（open / close）。下标换算 / 开合判定 /
 * 下标文案 / 无障碍标签全部复用 share core 纯函数；swipe-duration /
 * close-on-press-overlay / show-close / min-zoom / max-zoom 为 API 面对齐
 * 占位，wx.previewImage 无对应能力，本端不生效（登记于 docs / changeset）。
 */

/** ImagePreview Props（与 plus / uniapp 同构；wxapp props 可选即未传） */
export interface LhImagePreviewProps {
  /** 图片地址列表（空数组时 open() 守卫不打开） */
  images?: string[]
  /** 当前下标（受控；-1 或不传 = 关闭，哨兵值同 share LH_IMAGE_PREVIEW_CLOSED） */
  modelValue?: number | null
  /** 循环翻页（默认 true；仅作用于 open(index) 的下标归一） */
  loop?: boolean
  /** 展示下标指示（默认 true；本端不渲染自绘指示，仅产出 indexText 视图字段） */
  showIndex?: boolean
  /** 滑动动画时长 ms（默认 300；占位对齐 API 面，wx.previewImage 无此能力，不生效） */
  swipeDuration?: number | null
  /** 点击遮罩关闭（默认 true；占位对齐 API 面，wx.previewImage 无此能力，不生效） */
  closeOnPressOverlay?: boolean
  /** 展示关闭按钮（默认 true；占位对齐 API 面，wx.previewImage 无此能力，不生效） */
  showClose?: boolean
  /** 双指缩放下限（默认 1；占位对齐 API 面，原生预览自管缩放，不生效） */
  minZoom?: number | null
  /** 双指缩放上限（默认 3；占位对齐 API 面，原生预览自管缩放，不生效） */
  maxZoom?: number | null
}

/**
 * 默认值（properties 与单测的对齐基准，与 share
 * LH_IMAGE_PREVIEW_DEFAULTS 同值——薄壳形态只消费下标换算与文案，
 * 手势相关项在本端不生效）。显式非空类型：properties 声明允许 null
 * 透传（min-zoom / max-zoom / swipe-duration），缺省归一在 logic 层消费。
 */
export const LH_IMAGE_PREVIEW_DEFAULTS: {
  loop: boolean
  showIndex: boolean
  swipeDuration: number
  closeOnPressOverlay: boolean
  showClose: boolean
  minZoom: number
  maxZoom: number
} = {
  loop: true,
  showIndex: true,
  swipeDuration: 300,
  closeOnPressOverlay: true,
  showClose: true,
  minZoom: 1,
  maxZoom: 3,
}
