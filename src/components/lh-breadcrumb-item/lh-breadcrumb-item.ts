/**
 * lh-breadcrumb-item —— 面包屑导航项
 *
 * 结构对齐 share styles/breadcrumb：省略号按钮（折叠时渲染于隐藏项前）+
 * 链接（to 且非末项）或文本（末项）+ 分隔符。位置参数由父容器下发，
 * 见 lh-breadcrumb.ts。
 */
import type { WxComponentOptions, WxComponentInstance } from '../../types/wx'
import {
  getBreadcrumbItemAriaCurrent,
  getBreadcrumbItemClasses,
  LH_BREADCRUMB_ITEM_DEFAULTS,
  LH_BREADCRUMB_ITEM_POSITION_DEFAULTS,
} from './logic'
import type { LhBreadcrumbItemPosition, LhBreadcrumbItemProps } from './logic'
import { normalizePropsKeys } from '../../utils/props'

/** 组件实例（data 收敛出位置参数 + 反向调用容器） */
interface LhBreadcrumbItemInstance extends WxComponentInstance {
  data: Record<string, unknown> & { position: LhBreadcrumbItemPosition }
}

/** 父容器 relations 选择器 */
const PARENT_RELATION = '../lh-breadcrumb/lh-breadcrumb'

export function createLhBreadcrumbItemOptions(): WxComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      to: { type: String, value: LH_BREADCRUMB_ITEM_DEFAULTS.to },
    },

    data: {
      classes: [] as string[],
      index: -1,
      isLast: true,
      isHidden: false,
      ellipsisBefore: false,
      separator: LH_BREADCRUMB_ITEM_POSITION_DEFAULTS.separator,
      isLink: false,
      // 末项 aria-current（share getBreadcrumbItemAria 真源展平）
      ariaCurrent: '',
      position: { ...LH_BREADCRUMB_ITEM_POSITION_DEFAULTS } as LhBreadcrumbItemPosition,
    },

    observers: {
      to(this: LhBreadcrumbItemInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhBreadcrumbItemProps
        this.setData({
          classes: getBreadcrumbItemClasses(props, this.data.position),
          isLink: Boolean(props.to) && !this.data.position.isLast,
          ariaCurrent: getBreadcrumbItemAriaCurrent(this.data.position.isLast),
        })
      },
    },

    lifetimes: {
      attached(this: LhBreadcrumbItemInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhBreadcrumbItemProps
        this.setData({
          classes: getBreadcrumbItemClasses(props, this.data.position),
          ariaCurrent: getBreadcrumbItemAriaCurrent(this.data.position.isLast),
        })
      },
    },

    relations: {
      [PARENT_RELATION]: {
        type: 'parent',
      },
    },

    methods: {
      /** 父容器经 relations 下发位置参数 */
      applyBreadcrumbPosition(
        this: LhBreadcrumbItemInstance,
        position: LhBreadcrumbItemPosition,
      ) {
        const props = normalizePropsKeys(this.properties) as unknown as LhBreadcrumbItemProps
        this.setData({
          position,
          isLink: Boolean(props.to) && !position.isLast,
          classes: getBreadcrumbItemClasses(props, position),
          index: position.index,
          isLast: position.isLast,
          isHidden: position.isHidden,
          ellipsisBefore: position.ellipsisBefore,
          separator: position.separator,
          ariaCurrent: getBreadcrumbItemAriaCurrent(position.isLast),
        })
      },
      /** 点击链接：有 to 时页面跳转（与 uniapp 端的 navigateTo 口径一致） */
      onLinkTap(this: LhBreadcrumbItemInstance) {
        const to = (normalizePropsKeys(this.properties) as unknown as LhBreadcrumbItemProps).to
        if (to && typeof wx !== 'undefined' && typeof wx.navigateTo === 'function') {
          wx.navigateTo({ url: to })
        }
      },
      /** 点击省略号按钮：反向调用容器 expand */
      onEllipsisTap(this: LhBreadcrumbItemInstance) {
        const [parent] = this.getRelationNodes(PARENT_RELATION) as (
          | (WxComponentInstance & { expand?: () => void })
          | undefined
        )[]
        if (parent && typeof parent.expand === 'function') {
          parent.expand()
        }
      },
    },
  }
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhBreadcrumbItemOptions())
}
