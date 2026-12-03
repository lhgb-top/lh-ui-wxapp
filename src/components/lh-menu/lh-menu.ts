/**
 * lh-menu —— 导航菜单
 *
 * 结构对齐 share styles/menu：容器（模式 / 折叠修饰），子节点为
 * lh-menu-item 与 lh-sub-menu（relations child）。模式 / 活跃项 / 打开
 * 列表经 relations 下发；子项选中上抛 indexPath（祖先链由子项沿父 relations
 * 收集）。横向滚动靠容器 overflow-x（不套 scroll-view，保 share scss 的
 * flex 直系子结构，同 uniapp 口径）。
 */
import type { WxComponentOptions, WxComponentInstance } from '../../types/wx'
import {
  getMenuClasses,
  toggleMenuOpeneds,
  LH_MENU_DEFAULTS,
} from './logic'
import type { LhMenuProps } from './logic'
import { normalizePropsKeys } from '../../utils/props'

/** 子节点实例句柄类型（item / sub-menu 共同的下发方法） */
interface LhMenuChildNode extends WxComponentInstance {
  applyMenuContext(context: {
    activeKey: string
    mode: string
    collapse: boolean
    openeds: string[]
  }): void
}

/** 组件实例（追加本组件自定义方法） */
interface LhMenuInstance extends WxComponentInstance {
  broadcastMenuContext(): void
  getEffectiveOpeneds(): string[]
}

/** relations 选择器 */
const CHILD_RELATIONS = ['../lh-menu-item/lh-menu-item', '../lh-sub-menu/lh-sub-menu']

export function createLhMenuOptions(): WxComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      'model-value': { type: String, value: LH_MENU_DEFAULTS.modelValue },
      mode: { type: String, value: LH_MENU_DEFAULTS.mode },
      collapse: { type: Boolean, value: LH_MENU_DEFAULTS.collapse },
      'default-openeds': { type: Array, value: LH_MENU_DEFAULTS.defaultOpeneds },
      openeds: { type: Array, value: LH_MENU_DEFAULTS.openeds },
      'unique-opened': { type: Boolean, value: LH_MENU_DEFAULTS.uniqueOpened },
    },

    data: {
      classes: [] as string[],
      // 内部打开列表（受控 openeds 为空数组时启用）
      innerOpeneds: [] as string[],
    },

    observers: {
      'model-value, mode, collapse, openeds': function (this: LhMenuInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhMenuProps
        this.setData({ classes: getMenuClasses(props) })
        this.broadcastMenuContext()
      },
    },

    lifetimes: {
      attached(this: LhMenuInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhMenuProps
        const initial = props.defaultOpeneds?.length ? [...props.defaultOpeneds] : []
        this.setData({ classes: getMenuClasses(props), innerOpeneds: initial })
        this.broadcastMenuContext()
      },
    },

    relations: {
      [CHILD_RELATIONS[0]]: {
        type: 'child',
        linked(this: LhMenuInstance) {
          this.broadcastMenuContext()
        },
        unlinked(this: LhMenuInstance) {
          this.broadcastMenuContext()
        },
      },
      [CHILD_RELATIONS[1]]: {
        type: 'child',
        linked(this: LhMenuInstance) {
          this.broadcastMenuContext()
        },
        unlinked(this: LhMenuInstance) {
          this.broadcastMenuContext()
        },
      },
    },

    methods: {
      getEffectiveOpeneds(this: LhMenuInstance): string[] {
        const props = normalizePropsKeys(this.properties) as unknown as LhMenuProps
        return props.openeds && props.openeds.length > 0
          ? props.openeds
          : (this.data.innerOpeneds as string[])
      },
      broadcastMenuContext(this: LhMenuInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhMenuProps
        const context = {
          activeKey: props.modelValue,
          mode: props.mode,
          collapse: props.collapse,
          openeds: this.getEffectiveOpeneds(),
        }
        for (const selector of CHILD_RELATIONS) {
          const nodes = this.getRelationNodes(selector) as LhMenuChildNode[]
          nodes.forEach((node) => node.applyMenuContext(context))
        }
      },
      /** 子项选中上抛（indexPath 由子项沿父链收集完毕后调用） */
      onItemSelect(this: LhMenuInstance, payload: { index: string; indexPath: string[] }) {
        const props = normalizePropsKeys(this.properties) as unknown as LhMenuProps
        this.triggerEvent('update:model-value', { value: payload.index })
        this.triggerEvent('select', { index: payload.index, indexPath: payload.indexPath })
        // 非受控时同步内部活跃态广播（受控由 model-value observer 驱动）
        this.broadcastMenuContext()
        void props
      },
      /** 子菜单展开/收起切换（由 sub-menu 转发） */
      onSubMenuToggle(this: LhMenuInstance, payload: { index: string; opened: boolean }) {
        const props = normalizePropsKeys(this.properties) as unknown as LhMenuProps
        if (props.openeds && props.openeds.length > 0) {
          // 受控模式：仅回传事件，由使用方更新 openeds
          this.triggerEvent('update:openeds', {
            value: toggleMenuOpeneds(props.openeds, payload.index, props.uniqueOpened),
          })
        } else {
          const next = toggleMenuOpeneds(
            this.data.innerOpeneds as string[],
            payload.index,
            props.uniqueOpened,
          )
          this.setData({ innerOpeneds: next })
          this.broadcastMenuContext()
        }
        this.triggerEvent(payload.opened ? 'open' : 'close', {
          index: payload.index,
          indexPath: [payload.index],
        })
      },
    },
  }
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhMenuOptions())
}
