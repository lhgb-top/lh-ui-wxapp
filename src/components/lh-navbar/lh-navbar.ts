/**
 * lh-navbar —— 微信小程序原生 Navbar 顶部导航栏（新组件族批次 4）
 *
 * 【形态】应用级导航语义：中间标题 + 左 / 右操作（文字与 iconfont 图标
 * 可同显，share BEM：lh-navbar__left / __right / __title / __btn / __icon）。
 * bordered 默认 true（底部分隔线，--borderless 修饰类关闭）；fixed 固定
 * 顶部（z-index 1000，低于 floating-panel 与弹层栈），placeholder 缺省
 * 跟随 fixed（占位视图 .lh-navbar__placeholder 防塌陷）。
 *
 * 【契约】props 与事件与各端对齐：左 / 右操作点击 triggerEvent('left-click')
 * / triggerEvent('right-click')；存在性判定 / 类名 / 无障碍标签全部消费
 * share core/navbar 纯函数（logic.ts 胶水）。
 */
import type { WxComponentOptions, WxComponentInstance } from '../../types/wx'
import { createLhNavbarViewState } from './logic'
import type { LhNavbarViewState } from './logic'
import type { LhNavbarProps } from './types'
import { LH_NAVBAR_DEFAULTS } from './types'
import { normalizePropsKeys } from '../../utils/props'

/** 组件实例（追加本组件自定义字段与方法） */
interface LhNavbarInstance extends WxComponentInstance {
  readProps(): LhNavbarProps
  refresh(): void
}

export function createLhNavbarOptions(): WxComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      title: { type: String, value: LH_NAVBAR_DEFAULTS.title },
      'left-text': { type: String, value: LH_NAVBAR_DEFAULTS.leftText },
      'left-icon': { type: String, value: LH_NAVBAR_DEFAULTS.leftIcon },
      'right-text': { type: String, value: LH_NAVBAR_DEFAULTS.rightText },
      'right-icon': { type: String, value: LH_NAVBAR_DEFAULTS.rightIcon },
      bordered: { type: Boolean, value: LH_NAVBAR_DEFAULTS.bordered },
      fixed: { type: Boolean, value: LH_NAVBAR_DEFAULTS.fixed },
      // type: null：允许 null 透传（缺省走 share resolveNavbarProps 的 ?? fixed 归一）
      placeholder: { type: null, value: null },
    },

    data: {
      classes: [] as string[],
      showLeft: false,
      showRight: false,
      showPlaceholder: false,
      placeholderHeight: 0,
      ariaLabel: 'lh-navbar',
    },

    lifetimes: {
      attached(this: LhNavbarInstance) {
        this.refresh()
      },
    },

    observers: {
      'title, left-text, left-icon, right-text, right-icon, bordered, fixed, placeholder':
        function (this: LhNavbarInstance) {
          this.refresh()
        },
    },

    methods: {
      readProps(this: LhNavbarInstance): LhNavbarProps {
        const props = normalizePropsKeys(this.properties) as Record<string, unknown>
        return {
          title: (props.title as string) ?? '',
          leftText: (props.leftText as string) ?? '',
          leftIcon: (props.leftIcon as string) ?? '',
          rightText: (props.rightText as string) ?? '',
          rightIcon: (props.rightIcon as string) ?? '',
          bordered: (props.bordered as boolean) ?? true,
          fixed: (props.fixed as boolean) ?? false,
          placeholder: (props.placeholder as boolean | null) ?? null,
        }
      },

      refresh(this: LhNavbarInstance): void {
        const view: LhNavbarViewState = createLhNavbarViewState(this.readProps())
        this.setData(view)
      },

      /** 左侧操作点击（存在性由 showLeft 门控，share hasNavbarLeft 真源） */
      onLeftTap(this: LhNavbarInstance) {
        this.triggerEvent('left-click', {})
      },

      /** 右侧操作点击（存在性由 showRight 门控） */
      onRightTap(this: LhNavbarInstance) {
        this.triggerEvent('right-click', {})
      },
    },
  }
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhNavbarOptions())
}
