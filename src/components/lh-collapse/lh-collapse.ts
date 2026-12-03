/**
 * lh-collapse —— 折叠面板
 *
 * 容器：手风琴 / 常规两种口径，激活键经 relations 下发 lh-collapse-item，
 * 子项上抛切换。model-value 非空时受控生效，否则内部状态（初始值取
 * default-active-keys）。
 */
import type { WxComponentOptions, WxComponentInstance } from '../../types/wx'
import {
  getCollapseClasses,
  LH_COLLAPSE_DEFAULTS,
  normalizeCollapseKeys,
  toggleCollapseActive,
} from './logic'
import type { LhCollapseProps } from './logic'
import { normalizePropsKeys } from '../../utils/props'

/** 子项上下文（经 relations 下发） */
export interface LhCollapseContext {
  activeKeys: Array<string | number>
  accordion: boolean
}

interface LhCollapseInstance extends WxComponentInstance {
  getEffectiveKeys(): Array<string | number>
  broadcastCollapseContext(): void
  onItemToggle(key: string | number): void
}

/** relations 选择器 */
const CHILD_RELATION = '../lh-collapse-item/lh-collapse-item'

export function createLhCollapseOptions(): WxComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      'model-value': { type: null, value: LH_COLLAPSE_DEFAULTS.modelValue },
      accordion: { type: Boolean, value: LH_COLLAPSE_DEFAULTS.accordion },
      'default-active-keys': { type: Array, value: LH_COLLAPSE_DEFAULTS.defaultActiveKeys },
    },

    data: {
      classes: [] as string[],
      // 内部激活列表（非受控口径，model-value 非空时让位）
      innerActiveKeys: [] as Array<string | number>,
    },

    observers: {
      'model-value, accordion': function (this: LhCollapseInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhCollapseProps
        this.setData({ classes: getCollapseClasses(props) })
        this.broadcastCollapseContext()
      },
    },

    lifetimes: {
      attached(this: LhCollapseInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhCollapseProps
        const initial = (props.defaultActiveKeys ?? []).slice()
        this.setData({ classes: getCollapseClasses(props), innerActiveKeys: initial })
        this.broadcastCollapseContext()
      },
    },

    relations: {
      [CHILD_RELATION]: {
        type: 'child',
        linked(this: LhCollapseInstance) {
          this.broadcastCollapseContext()
        },
        unlinked(this: LhCollapseInstance) {
          this.broadcastCollapseContext()
        },
      },
    },

    methods: {
      getEffectiveKeys(this: LhCollapseInstance): Array<string | number> {
        const props = normalizePropsKeys(this.properties) as unknown as LhCollapseProps
        return props.modelValue && props.modelValue.length > 0
          ? normalizeCollapseKeys(props.modelValue)
          : (this.data.innerActiveKeys as Array<string | number>)
      },
      broadcastCollapseContext(this: LhCollapseInstance) {
        const context: LhCollapseContext = {
          activeKeys: this.getEffectiveKeys(),
          accordion: !!(normalizePropsKeys(this.properties) as unknown as LhCollapseProps)
            .accordion,
        }
        const nodes = (this.getRelationNodes(CHILD_RELATION) as
          | (WxComponentInstance & {
              applyCollapseContext?: (c: LhCollapseContext, index: number) => void
            })[]
        ) ?? []
        // 序号由 relations 链顺序决定（未传 name 的项按序号兜底）
        nodes.forEach((node, index) => node.applyCollapseContext?.(context, index))
      },
      /** 子项上抛的切换（share toggleCollapseKey 真源） */
      onItemToggle(this: LhCollapseInstance, key: string | number) {
        const props = normalizePropsKeys(this.properties) as unknown as LhCollapseProps
        const next = toggleCollapseActive(
          this.getEffectiveKeys(),
          key,
          props.accordion,
        )
        // 受控时仅发事件（视图由 model-value observer 驱动）；非受控同步内部态
        if (!(props.modelValue && props.modelValue.length > 0)) {
          this.setData({ innerActiveKeys: next })
        }
        this.triggerEvent('update:model-value', { value: next })
        this.triggerEvent('change', { value: next })
        this.broadcastCollapseContext()
      },
    },
  }
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhCollapseOptions())
}
