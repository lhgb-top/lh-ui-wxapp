/**
 * lh-tab-pane —— 标签页面板
 *
 * 常驻渲染（hidden 属性显隐），name / label / disabled 经 relations 注册
 * 到 lh-tabs 容器；label 等属性变化时通知容器重收（头部文案实时性）。
 */
import type { WxComponentOptions, WxComponentInstance } from '../../types/wx'
import { LH_TAB_PANE_DEFAULTS } from './logic'
import { normalizePropsKeys } from '../../utils/props'

/** 组件实例（暴露 name / label / disabled 给容器经 relations 读取） */
interface LhTabPaneInstance extends WxComponentInstance {
  name: string
  label: string
  disabled: boolean
}

export function createLhTabPaneOptions(): WxComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      name: { type: String, value: LH_TAB_PANE_DEFAULTS.name },
      label: { type: String, value: LH_TAB_PANE_DEFAULTS.label },
      disabled: { type: Boolean, value: LH_TAB_PANE_DEFAULTS.disabled },
    },

    data: {
      active: false,
    },

    observers: {
      'name, label, disabled': function (this: LhTabPaneInstance) {
        const props = normalizePropsKeys(this.properties) as {
          name: string
          label: string
          disabled: boolean
        }
        this.name = props.name
        this.label = props.label
        this.disabled = props.disabled
        // 通知容器重收记录（头部文案 / 禁用态实时性）
        const nodes = (this.getRelationNodes('../lh-tabs/lh-tabs') as
          | (WxComponentInstance & { collectTabRecords?: () => void })[]
        ) ?? []
        const parent = nodes[0]
        if (parent && typeof parent.collectTabRecords === 'function') {
          parent.collectTabRecords()
        }
      },
    },

    lifetimes: {
      attached(this: LhTabPaneInstance) {
        const props = normalizePropsKeys(this.properties) as {
          name: string
          label: string
          disabled: boolean
        }
        this.name = props.name
        this.label = props.label
        this.disabled = props.disabled
      },
    },

    relations: {
      '../lh-tabs/lh-tabs': {
        type: 'parent',
      },
    },

    methods: {
      /** 容器经 relations 下发活跃态 */
      applyTabActive(this: LhTabPaneInstance, active: boolean) {
        this.setData({ active })
      },
    },
  }
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhTabPaneOptions())
}
