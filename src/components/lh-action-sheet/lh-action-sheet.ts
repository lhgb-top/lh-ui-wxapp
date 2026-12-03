/**
 * lh-action-sheet —— 微信小程序原生 ActionSheet 动作面板（新组件族批次 4）
 *
 * 【形态】底部圆角卡片（share styles：transform translateY 进出，--visible
 * 修饰类承显隐过渡）+ 顶部标题（可选）+ 分组动作项（相邻同 group 一组，
 * 组间分隔线；禁用置灰、danger 危险色）+ 取消按钮（显式空串隐藏）。遮罩
 * 走本端 overlay 体系：构建期内联补丁 .lh-action-sheet__overlay（全屏
 * 半透明，z-index 低于面板），同 dialog 的 catchtouchmove 滚动锁口径。
 *
 * 【契约】显隐受控（model-value）：选择项抛 select（{ index, item }）+
 * update:model-value（{ value: false }）；取消按钮抛 cancel +
 * update:model-value（{ value: false }）；遮罩点击 close-on-click-mask
 * 门控（share canCloseActionSheet 真源）后抛 update:model-value 关闭。
 * 分组 / 禁用 / 类名 / 无障碍标签全部消费 share core/action-sheet 纯函数。
 */
import type { WxComponentOptions, WxComponentInstance } from '../../types/wx'
import {
  canCloseByMask,
  createLhActionSheetViewState,
} from './logic'
import type { LhActionSheetItemView, LhActionSheetViewState } from './logic'
import type { LhActionSheetItem, LhActionSheetProps } from './types'
import { LH_ACTION_SHEET_DEFAULTS } from './types'
import { normalizePropsKeys } from '../../utils/props'

/** 组件实例（追加本组件自定义字段与方法） */
interface LhActionSheetInstance extends WxComponentInstance {
  readProps(): LhActionSheetProps
  refresh(): void
  close(reason: 'select' | 'cancel' | 'maskClick'): void
  onItemClick(event: { currentTarget?: { dataset?: { index?: string } } }): void
}

export function createLhActionSheetOptions(): WxComponentOptions {
  return {
    options: { multipleSlots: false, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      'model-value': { type: Boolean, value: LH_ACTION_SHEET_DEFAULTS.modelValue },
      items: { type: Array, value: LH_ACTION_SHEET_DEFAULTS.items },
      title: { type: String, value: LH_ACTION_SHEET_DEFAULTS.title },
      // type: null：允许空串与 null 透传（空串隐藏取消按钮，null 走 locales 兜底）
      'cancel-text': { type: null, value: LH_ACTION_SHEET_DEFAULTS.cancelText },
      'close-on-click-mask': { type: Boolean, value: LH_ACTION_SHEET_DEFAULTS.closeOnClickMask },
      'safe-area-inset-bottom': { type: Boolean, value: LH_ACTION_SHEET_DEFAULTS.safeAreaInsetBottom },
    },

    data: {
      visible: false,
      classes: [] as string[],
      groups: [] as LhActionSheetItemView[][],
      showCancel: true,
      cancelLabel: '取消',
      ariaLabel: 'lh-action-sheet',
    },

    lifetimes: {
      attached(this: LhActionSheetInstance) {
        this.refresh()
      },
    },

    observers: {
      'model-value, items, title, cancel-text, close-on-click-mask, safe-area-inset-bottom':
        function (this: LhActionSheetInstance) {
          this.refresh()
        },
    },

    methods: {
      readProps(this: LhActionSheetInstance): LhActionSheetProps {
        const props = normalizePropsKeys(this.properties) as Record<string, unknown>
        return {
          modelValue: (props.modelValue as boolean) ?? false,
          items: (props.items as LhActionSheetItem[]) ?? [],
          title: (props.title as string) ?? '',
          cancelText: (props.cancelText as string | null) ?? null,
          closeOnClickMask: (props.closeOnClickMask as boolean) ?? true,
          safeAreaInsetBottom: (props.safeAreaInsetBottom as boolean) ?? true,
        }
      },

      refresh(this: LhActionSheetInstance): void {
        const view: LhActionSheetViewState = createLhActionSheetViewState(this.readProps())
        this.setData(view)
      },

      /** 关闭（受控通道：update:model-value，由使用方回落 model-value） */
      close(this: LhActionSheetInstance, _reason: 'select' | 'cancel' | 'maskClick') {
        this.triggerEvent('update:model-value', { value: false })
      },

      onItemClick(this: LhActionSheetInstance, event) {
        const rawIndex = event.currentTarget?.dataset?.index
        if (rawIndex == null) return
        const index = Number(rawIndex)
        const groups = this.data.groups as LhActionSheetItemView[][]
        const view = groups.flatMap((g) => g).find((it) => it.index === index)
        if (!view) return
        // 禁用项不响应（--disabled 修饰类置灰，点击无动作）
        if (!view.enabled) return
        this.triggerEvent('select', { index, item: view.raw })
        this.close('select')
      },

      onCancelTap(this: LhActionSheetInstance) {
        this.triggerEvent('cancel', {})
        this.close('cancel')
      },

      /** 遮罩点击：close-on-click-mask 门控（share canCloseActionSheet 真源） */
      onMaskTap(this: LhActionSheetInstance) {
        if (!canCloseByMask(this.readProps())) return
        this.close('maskClick')
      },

      // 遮罩与弹层 catchtouchmove 拦截滚动穿透（同 dialog 口径，无 DOM 解法时的端惯例）
      noop() {},
    },
  }
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhActionSheetOptions())
}
