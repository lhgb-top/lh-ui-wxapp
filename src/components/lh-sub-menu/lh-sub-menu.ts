/**
 * lh-sub-menu —— 导航子菜单
 *
 * 结构对齐 share styles/menu：标题（__title + __arrow）+ 内联面板（__inline
 * > __inline-content，纵向未折叠）或飞出面板（__popper，root-portal 承载，
 * 横向 / 折叠态）+ 页内透明遮罩（__mask，点击关闭）。
 *
 * 【aria】标题节点落 role="menuitem" + aria-expanded + aria-disabled
 * （share getSubMenuAria 真源，logic 层展平）。
 *
 * 【端内暂缓】嵌套 sub-menu（sub-menu 内再套 sub-menu）：小程序 relations
 * 无法对同一目标组件同时声明 parent 与 child 两端（对象键冲突），暂不
 * 支持；仅支持 menu > sub-menu > item 一级飞出。plus / uniapp 支持。
 */
import type { WxComponentOptions, WxComponentInstance } from '../../types/wx'
import {
  buildMaskStyle,
  buildPopperStyle,
  getInitialPopperStyle,
  getSubMenuClasses,
  getSubMenuTitleAria,
  LH_SUB_MENU_CONTEXT_DEFAULTS,
  LH_SUB_MENU_DEFAULTS,
  usePopperPanel,
} from './logic'
import type { LhMenuContext, LhSubMenuProps } from './logic'
import { normalizePropsKeys } from '../../utils/props'
import { getWindowViewport, measurePageRect, measureRect } from '../../utils/measure'
import { nextLhZIndex } from '../../utils/overlay'
import { computePosition } from '@lh-ui/share/lib/core/shared/popper'

interface LhSubMenuInstance extends WxComponentInstance {
  data: Record<string, unknown> & { context: LhMenuContext }
  applyMenuContext(context: LhMenuContext): void
  refreshSubActive(): void
  buildViewState(): void
  openPanel(): void
  closePanel(): void
  positionPanel(): Promise<void>
  collectAncestorPath(): string[]
  menuIndex: string
}

/** 实例唯一 id 序号（页面内选择器唯一性） */
let subMenuSeq = 0

const ITEM_RELATION = '../lh-menu-item/lh-menu-item'
const MENU_RELATION = '../lh-menu/lh-menu'

export function createLhSubMenuOptions(): WxComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      index: { type: String, value: LH_SUB_MENU_DEFAULTS.index },
      title: { type: String, value: LH_SUB_MENU_DEFAULTS.title },
      disabled: { type: Boolean, value: LH_SUB_MENU_DEFAULTS.disabled },
    },

    data: {
      classes: [] as string[],
      opened: false,
      active: false,
      context: { ...LH_SUB_MENU_CONTEXT_DEFAULTS } as LhMenuContext,
      // 飞出面板（横向 / 折叠态）
      panelOpen: false,
      popperStyle: getInitialPopperStyle(),
      maskStyle: '',
      portalZIndex: 0,
      triggerId: '',
      panelId: '',
      ariaRole: 'menuitem',
      ariaExpanded: false,
      ariaDisabled: false,
    },

    observers: {
      'index, title, disabled': function (this: LhSubMenuInstance) {
        this.menuIndex = String(
          (normalizePropsKeys(this.properties) as unknown as LhSubMenuProps).index,
        )
        this.buildViewState()
      },
    },

    lifetimes: {
      attached(this: LhSubMenuInstance) {
        subMenuSeq += 1
        const seq = subMenuSeq
        this.menuIndex = String(
          (normalizePropsKeys(this.properties) as unknown as LhSubMenuProps).index,
        )
        this.setData({
          triggerId: `lh-sub-menu-trigger-${seq}`,
          panelId: `lh-sub-menu-panel-${seq}`,
        })
        this.buildViewState()
      },
    },

    relations: {
      [MENU_RELATION]: {
        type: 'parent',
      },
      [ITEM_RELATION]: {
        type: 'child',
      },
    },

    methods: {
      applyMenuContext(this: LhSubMenuInstance, context: LhMenuContext) {
        const props = normalizePropsKeys(this.properties) as unknown as LhSubMenuProps
        const opened = props.index ? context.openeds.includes(props.index) : false
        this.setData({ context, opened })
        this.buildViewState()
        // 透传给下级 item（保持模式一致）
        const itemNodes = this.getRelationNodes(ITEM_RELATION) as
          | (WxComponentInstance & { applyMenuContext?: (c: LhMenuContext) => void })[]
        itemNodes.forEach((node) => node.applyMenuContext?.(context))
      },
      /** 刷新活跃态（下级任一 item 激活则本菜单挂 --active） */
      refreshSubActive(this: LhSubMenuInstance) {
        const itemNodes = this.getRelationNodes(ITEM_RELATION) as
          | (WxComponentInstance & { data?: Record<string, unknown> })[]
        const anyItemActive = itemNodes.some((node) => Boolean(node.data?.active))
        if (anyItemActive !== this.data.active) {
          this.setData({ active: anyItemActive })
          this.buildViewState()
        }
      },
      buildViewState(this: LhSubMenuInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhSubMenuProps
        const opened = Boolean(this.data.opened) || Boolean(this.data.panelOpen)
        const aria = getSubMenuTitleAria(opened, props.disabled)
        this.setData({
          classes: getSubMenuClasses(Boolean(this.data.active), props.disabled, opened),
          ariaRole: aria.role,
          ariaExpanded: aria.expanded,
          ariaDisabled: aria.disabled,
        })
      },
      collectAncestorPath(this: LhSubMenuInstance): string[] {
        // 顶级 sub-menu 无 sub-menu 祖先（嵌套为端内暂缓项）
        return []
      },
      /** 标题点击：内联切换 / 飞出面板打开 */
      onTitleTap(this: LhSubMenuInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhSubMenuProps
        if (props.disabled || !props.index) return
        if (usePopperPanel(this.data.context)) {
          if (this.data.panelOpen) this.closePanel()
          else this.openPanel()
          return
        }
        const menus = this.getRelationNodes(MENU_RELATION) as
          | (WxComponentInstance & {
              onSubMenuToggle?: (p: { index: string; opened: boolean }) => void
            })[]
        const menu = menus[0]
        if (menu && typeof menu.onSubMenuToggle === 'function') {
          menu.onSubMenuToggle({ index: props.index, opened: !this.data.opened })
        }
      },
      openPanel(this: LhSubMenuInstance) {
        const zIndex = nextLhZIndex()
        this.setData(
          {
            panelOpen: true,
            popperStyle: getInitialPopperStyle(),
            maskStyle: buildMaskStyle(zIndex),
            portalZIndex: zIndex + 1,
          },
          () => {
            // 两帧度量：渲染完成后量 trigger + 面板，喂 share computePosition
            this.positionPanel()
          },
        )
      },
      async positionPanel(this: LhSubMenuInstance) {
        const context = this.data.context
        const placement = context.mode === 'horizontal' ? 'bottom-start' : 'right-start'
        const [trigger, panel] = await Promise.all([
          measureRect(this, `#${this.data.triggerId as string}`),
          measurePageRect(`#${this.data.panelId as string}`),
        ])
        if (!trigger || !panel) {
          console.error('[lh-sub-menu] 面板度量失败，保持隐藏')
          return
        }
        const position = computePosition(trigger, panel, getWindowViewport(), {
          placement,
          gap: 0,
        })
        this.setData({
          popperStyle: buildPopperStyle(
            position.top,
            position.left,
            Number(this.data.portalZIndex),
          ),
        })
      },
      closePanel(this: LhSubMenuInstance) {
        this.setData({ panelOpen: false, popperStyle: getInitialPopperStyle() })
      },
      onMaskTap(this: LhSubMenuInstance) {
        this.closePanel()
      },
      noop() {},
    },
  }
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhSubMenuOptions())
}
