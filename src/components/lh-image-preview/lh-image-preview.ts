/**
 * lh-image-preview —— 微信小程序原生 ImagePreview 图片预览组件（新组件族批次 2）
 *
 * 【形态】降级为原生 API 薄壳：wx.previewImage({ urls, current }) 免费获得
 * 原生缩放与滑动（web 三端自绘 portal + 手势的形态不在本端交付）。
 * 组件本身不渲染遮罩 / swiper / 手势层——根视图为触发器包裹层
 * （default slot），点击触发器（bindtap）或经 selectComponent 调用
 * open(index) 打开原生预览。
 *
 * 【调度】attached 即产出视图数据（开合态 / 下标文案 / 无障碍标签，
 * runtime-smoke 口径）；images / model-value / show-index 变化经 observers
 * 联动重算。wx.previewImage 在组件方法内调用（logic 层 buildOpenParams
 * 只产纯参数，便于单测 mock——纯函数部分进 logic，副作用留在方法层）。
 *
 * 【契约】开合判定 / 下标换算 / 下标文案 / 无障碍标签 / props 契约归一
 * 全部消费 share core/image-preview 纯函数。
 *
 * 【登记差异（平台降级）】swipe-duration / close-on-press-overlay /
 * show-close / min-zoom / max-zoom 为 API 面对齐占位——wx.previewImage 无
 * 对应能力，本端不生效（登记于 docs / changeset）。close() 无原生关闭 API：
 * 置 modelValue=-1 并 triggerEvent close。modelValue 回写走本仓 switch 同款
 * setData 回写 + triggerEvent('update:model-value') 双通道（对齐 dialog /
 * drawer 等既有事件口径）。
 */
import type { WxComponentOptions, WxComponentInstance } from '../../types/wx'
import {
  buildOpenParams,
  createLhImagePreviewViewState,
  resolveCurrentIndex,
  LH_IMAGE_PREVIEW_CLOSED,
  type LhImagePreviewViewState,
} from './logic'
import type { LhImagePreviewProps } from './logic'
import { normalizePropsKeys } from '../../utils/props'

/** 组件实例（追加本组件自定义字段与方法） */
interface LhImagePreviewInstance extends WxComponentInstance {
  readProps(): LhImagePreviewProps
  refresh(): void
  applyModelValue(value: number): void
  open(index?: number): void
  close(): void
  onTriggerTap(): void
}

export function createLhImagePreviewOptions(): WxComponentOptions {
  return {
    options: { multipleSlots: false, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      images: { type: Array, value: [] },
      // type: null：允许 -1（关闭哨兵）透传，缺省走 logic 层归一
      'model-value': { type: null, value: LH_IMAGE_PREVIEW_CLOSED },
      loop: { type: Boolean, value: true },
      'show-index': { type: Boolean, value: true },
      // 占位对齐 API 面（type: null 允许 null 透传；wx.previewImage 无此能力，不生效）
      'swipe-duration': { type: null, value: 300 },
      'close-on-press-overlay': { type: Boolean, value: true },
      'show-close': { type: Boolean, value: true },
      'min-zoom': { type: null, value: 1 },
      'max-zoom': { type: null, value: 3 },
    },

    data: {
      classes: [] as string[],
      indexText: '',
      ariaLabel: '',
      open: false,
    },

    lifetimes: {
      attached(this: LhImagePreviewInstance) {
        this.refresh()
      },
    },

    observers: {
      'images, model-value, show-index': function (this: LhImagePreviewInstance) {
        this.refresh()
      },
    },

    methods: {
      readProps(this: LhImagePreviewInstance): LhImagePreviewProps {
        return normalizePropsKeys(this.properties) as unknown as LhImagePreviewProps
      },

      refresh(this: LhImagePreviewInstance): void {
        const props = this.readProps()
        const view: LhImagePreviewViewState = createLhImagePreviewViewState(props)
        this.setData(view)
      },

      /**
       * 回写 modelValue 并重算视图状态（switch 同款 setData 回写口径）。
       *
       * 真实运行时 setData({'model-value': v}) 同步更新属性并触发 observers
       * 重算；单测 FakeInstance 只写 data，此处显式以合并后 props 重算一次，
       * 保证两端视图状态一致。
       */
      applyModelValue(this: LhImagePreviewInstance, value: number): void {
        this.setData({ 'model-value': value })
        this.setData(createLhImagePreviewViewState({ ...this.readProps(), modelValue: value }))
        this.triggerEvent('update:model-value', { value })
      },

      /**
       * 打开原生预览（经 selectComponent 调用）。
       *
       * index 缺省取 0，经 share resolveImagePreviewIndex 归一（loop 回绕 /
       * 边界钳制）；空列表守卫：images 为空时告警并放弃。wx.previewImage
       * 成功后回写 modelValue=index 并 triggerEvent change；fail 兜底告警。
       */
      open(this: LhImagePreviewInstance, index?: number): void {
        const params = buildOpenParams(this.readProps(), index)
        if (!params) {
          console.warn('[lh-ui] lh-image-preview images 为空，未打开预览')
          return
        }
        wx.previewImage({
          urls: params.urls,
          current: params.current,
          success: () => {
            this.applyModelValue(params.index)
            this.triggerEvent('change', { index: params.index })
          },
          fail: (err) => {
            console.warn(`[lh-ui] lh-image-preview wx.previewImage 调用失败：${err?.errMsg ?? ''}`)
          },
        })
      },

      /**
       * 关闭（经 selectComponent 调用）。
       *
       * wx.previewImage 无原生关闭 API：置 modelValue=-1 并 triggerEvent close
       * （差异已登记 docs / changeset）。
       */
      close(this: LhImagePreviewInstance): void {
        this.applyModelValue(LH_IMAGE_PREVIEW_CLOSED)
        this.triggerEvent('close', {})
      },

      /** 点击触发器包裹层：从当前下标续看（未打开时从默认 0 张起） */
      onTriggerTap(this: LhImagePreviewInstance): void {
        const current = resolveCurrentIndex(this.readProps())
        this.open(current >= 0 ? current : 0)
      },
    },
  }
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhImagePreviewOptions())
}
