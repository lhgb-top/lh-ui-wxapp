/**
 * lh-tabbar —— 微信小程序原生 Tabbar 底部标签栏（新组件族批次 4）
 *
 * 【形态】应用级底部导航：items 驱动的标签项序列（图标 iconfont 字形 +
 * 文案 + 角标 / 圆点），激活项受控（model-value，越界钳制）。fixed 默认
 * true（z-index 1050，高于 navbar 低于 floating-panel），placeholder 缺省
 * true（占位视图 .lh-tabbar__placeholder 防塌陷），safe-area-inset-bottom
 * 默认 true（--safe-area 修饰类）。
 *
 * 【契约】props 与事件与各端对齐：切换抛 select（{ index, item }）+
 * update:model-value（{ value }）；禁用项不响应（share
 * isActionSheetItemEnabled 同构口径由 getTabbarItemClassNames 的 --disabled
 * 修饰类承载）。类名 / 激活下标 / 项视图 / 占位全部消费 share core/tabbar
 * 纯函数（logic.ts 胶水）。
 *
 * 【路由】不集成路由（DEV-F1 先例）：使用方在 select 回调里自行
 * wx.switchTab / navigateTo。
 */
import type { WxComponentOptions, WxComponentInstance } from '../../types/wx'
import { createLhTabbarViewState } from './logic'
import type { LhTabbarItemView, LhTabbarViewState } from './logic'
import type { LhTabbarItem, LhTabbarProps } from './types'
import { LH_TABBAR_DEFAULTS } from './types'
import { normalizePropsKeys } from '../../utils/props'

/** 组件实例（追加本组件自定义字段与方法） */
interface LhTabbarInstance extends WxComponentInstance {
  readProps(): LhTabbarProps
  refresh(): void
  onItemClick(event: { currentTarget?: { dataset?: { index?: string } } }): void
}

export function createLhTabbarOptions(): WxComponentOptions {
  return {
    options: { multipleSlots: false, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      // type: null：允许数字与 null 透传（缺省走 logic 层归一 + share 钳制）
      'model-value': { type: null, value: LH_TABBAR_DEFAULTS.modelValue },
      items: { type: Array, value: LH_TABBAR_DEFAULTS.items },
      fixed: { type: Boolean, value: LH_TABBAR_DEFAULTS.fixed },
      placeholder: { type: Boolean, value: LH_TABBAR_DEFAULTS.placeholder },
      'safe-area-inset-bottom': { type: Boolean, value: LH_TABBAR_DEFAULTS.safeAreaInsetBottom },
    },

    data: {
      classes: [] as string[],
      activeIndex: 0,
      items: [] as LhTabbarItemView[],
      showPlaceholder: false,
      placeholderHeight: 0,
    },

    lifetimes: {
      attached(this: LhTabbarInstance) {
        this.refresh()
      },
    },

    observers: {
      'model-value, items, fixed, placeholder, safe-area-inset-bottom':
        function (this: LhTabbarInstance) {
          this.refresh()
        },
    },

    methods: {
      readProps(this: LhTabbarInstance): LhTabbarProps {
        const props = normalizePropsKeys(this.properties) as Record<string, unknown>
        return {
          modelValue: (props.modelValue as number | null) ?? null,
          items: (props.items as LhTabbarItem[]) ?? [],
          fixed: (props.fixed as boolean) ?? true,
          placeholder: (props.placeholder as boolean) ?? true,
          safeAreaInsetBottom: (props.safeAreaInsetBottom as boolean) ?? true,
        }
      },

      refresh(this: LhTabbarInstance): void {
        const view: LhTabbarViewState = createLhTabbarViewState(this.readProps())
        this.setData(view)
      },

      /** 点击标签项：禁用项跳过，抛 update:model-value + select（受控切换） */
      onItemClick(this: LhTabbarInstance, event) {
        const rawIndex = event.currentTarget?.dataset?.index
        if (rawIndex == null) return
        const index = Number(rawIndex)
        const items = this.data.items as LhTabbarItemView[]
        const view = items[index]
        if (!view) return
        // 禁用项不响应（--disabled 修饰类置灰，点击无动作）
        if (view.disabled) return
        if (index === (this.data.activeIndex as number)) return
        this.triggerEvent('update:model-value', { value: index })
        this.triggerEvent('select', { index, item: view.raw })
      },
    },
  }
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhTabbarOptions())
}
