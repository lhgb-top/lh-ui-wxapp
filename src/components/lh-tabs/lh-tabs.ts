/**
 * lh-tabs —— 标签页
 *
 * 结构对齐 share styles/tabs：页签头（scroll-x scroll-view 承载，防溢出）+
 * 内容槽（常驻渲染，面板以 hidden 显隐）。页签记录由 lh-tab-pane 经
 * relations 注册汇总（见 logic.ts 端内机制）。
 */
import type { WxComponentOptions, WxComponentInstance } from '../../types/wx'
import {
  buildHeadAriaMap,
  getTabHeadClasses,
  getTabsClasses,
  LH_TABS_DEFAULTS,
  resolveTabsActiveName,
} from './logic'
import type { LhTabHeadAria, LhTabRecord, LhTabsProps } from './logic'
import { normalizePropsKeys } from '../../utils/props'

/** 子节点实例句柄类型（lh-tab-pane 暴露的下发方法与注册字段） */
interface LhTabPaneNode extends WxComponentInstance {
  applyTabActive(active: boolean): void
  name: string
  label: string
  disabled: boolean
}

/** 组件实例（追加本组件自定义方法） */
interface LhTabsInstance extends WxComponentInstance {
  collectTabRecords(): void
  applyActiveToPanes(active: string): void
  buildHeadClasses(
    records: LhTabRecord[],
    active: string,
    props: LhTabsProps,
  ): Record<string, string[]>
}

/** relations 选择器（相对本组件目录的子组件路径） */
const PANE_RELATION = '../lh-tab-pane/lh-tab-pane'

export function createLhTabsOptions(): WxComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      'model-value': { type: String, value: LH_TABS_DEFAULTS.modelValue },
      type: { type: String, value: LH_TABS_DEFAULTS.type },
      closable: { type: Boolean, value: LH_TABS_DEFAULTS.closable },
      addable: { type: Boolean, value: LH_TABS_DEFAULTS.addable },
      'tab-position': { type: String, value: LH_TABS_DEFAULTS.tabPosition },
    },

    data: {
      classes: [] as string[],
      records: [] as LhTabRecord[],
      activeName: '',
      headClasses: {} as Record<string, string[]>,
      headArias: {} as Record<string, LhTabHeadAria>,
    },

    observers: {
      'model-value': function (this: LhTabsInstance) {
        this.collectTabRecords()
      },
      'type, tab-position': function (this: LhTabsInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhTabsProps
        this.setData({ classes: getTabsClasses(props) })
      },
    },

    lifetimes: {
      attached(this: LhTabsInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhTabsProps
        this.setData({ classes: getTabsClasses(props) })
        this.collectTabRecords()
      },
    },

    relations: {
      [PANE_RELATION]: {
        type: 'child',
        linked(this: LhTabsInstance) {
          this.collectTabRecords()
        },
        unlinked(this: LhTabsInstance) {
          this.collectTabRecords()
        },
      },
    },

    methods: {
      collectTabRecords(this: LhTabsInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhTabsProps
        const nodes = this.getRelationNodes(PANE_RELATION) as LhTabPaneNode[]
        const records: LhTabRecord[] = nodes.map((node) => ({
          name: String(node.name ?? ''),
          label: String(node.label ?? ''),
          disabled: Boolean(node.disabled),
        }))
        const active = resolveTabsActiveName(records, props.modelValue)
        const headClasses: Record<string, string[]> = {}
        records.forEach((record) => {
          headClasses[record.name] = getTabHeadClasses(
            record.name === active,
            record.disabled,
          )
        })
        this.setData({ records, activeName: active, headClasses, headArias: buildHeadAriaMap(records, active) })
        this.applyActiveToPanes(active)
      },
      applyActiveToPanes(this: LhTabsInstance, active: string) {
        const nodes = this.getRelationNodes(PANE_RELATION) as LhTabPaneNode[]
        nodes.forEach((node) => {
          node.applyTabActive(node.name === active)
        })
      },
      /** 点击页签头：切换活跃（disabled 跳过） */
      onTabTap(this: LhTabsInstance, event: { currentTarget?: { dataset?: { name?: string } } }) {
        const name = event.currentTarget?.dataset?.name
        if (typeof name !== 'string') return
        const records = this.data.records as LhTabRecord[]
        const record = records.find((r) => r.name === name)
        if (!record || record.disabled || name === this.data.activeName) return
        const props = normalizePropsKeys(this.properties) as unknown as LhTabsProps
        this.setData({
          activeName: name,
          headClasses: this.buildHeadClasses(records, name, props),
          headArias: buildHeadAriaMap(records, name),
        })
        this.applyActiveToPanes(name)
        this.triggerEvent('update:model-value', { value: name })
        this.triggerEvent('tab-change', { name })
      },
      buildHeadClasses(
        records: LhTabRecord[],
        active: string,
        _props: LhTabsProps,
      ): Record<string, string[]> {
        const headClasses: Record<string, string[]> = {}
        records.forEach((record) => {
          headClasses[record.name] = getTabHeadClasses(record.name === active, record.disabled)
        })
        Object.keys(headClasses).forEach((k) => {
          if (!records.some((r) => r.name === k)) delete headClasses[k]
        })
        return headClasses
      },
      /** 关闭页签（closable；实际移除由使用方删 lh-tab-pane 节点） */
      onTabClose(this: LhTabsInstance, event: { currentTarget?: { dataset?: { name?: string } } }) {
        const name = event.currentTarget?.dataset?.name
        if (typeof name !== 'string') return
        this.triggerEvent('tab-remove', { name })
      },
      /** 新增页签（addable） */
      onAdd(this: LhTabsInstance) {
        this.triggerEvent('tab-add', {})
      },
    },
  }
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhTabsOptions())
}
