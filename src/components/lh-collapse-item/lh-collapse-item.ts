/**
 * lh-collapse-item —— 折叠面板项
 *
 * 展开态由容器 lh-collapse 经 relations 下发；点击上抛 key 由容器统一切换。
 */
import type { WxComponentOptions, WxComponentInstance } from '../../types/wx'
import {
  getCollapseItemClasses,
  getCollapseItemKey,
  LH_COLLAPSE_ITEM_DEFAULTS,
} from './logic'
import type { LhCollapseItemProps } from './logic'
import { normalizePropsKeys } from '../../utils/props'
import type { LhCollapseContext } from '../lh-collapse/lh-collapse'

interface LhCollapseItemInstance extends WxComponentInstance {
  applyCollapseContext(context: LhCollapseContext, index: number): void
  buildViewState(): void
}

export function createLhCollapseItemOptions(): WxComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      title: { type: String, value: LH_COLLAPSE_ITEM_DEFAULTS.title },
      disabled: { type: Boolean, value: LH_COLLAPSE_ITEM_DEFAULTS.disabled },
      name: { type: null, value: LH_COLLAPSE_ITEM_DEFAULTS.name },
    },

    data: {
      classes: ['lh-collapse__item'] as string[],
      expanded: false,
      // 容器下发的上下文（activeKeys + accordion）与 relations 序号
      context: { activeKeys: [] as Array<string | number>, accordion: false } as LhCollapseContext,
      itemIndex: -1,
    },

    relations: {
      '../lh-collapse/lh-collapse': {
        type: 'parent',
      },
    },

    lifetimes: {
      attached(this: LhCollapseItemInstance) {
        this.buildViewState()
      },
    },

    methods: {
      applyCollapseContext(this: LhCollapseItemInstance, context: LhCollapseContext, index: number) {
        this.setData({ context, itemIndex: index < 0 ? 0 : index })
        this.buildViewState()
      },
      buildViewState(this: LhCollapseItemInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhCollapseItemProps
        const context = this.data.context as LhCollapseContext
        const key = getCollapseItemKey(props.name, Number(this.data.itemIndex) || 0)
        const expanded = context.activeKeys.some(
          (active) => String(active) === String(key),
        )
        this.setData({
          classes: getCollapseItemClasses(expanded, props.disabled),
          expanded,
        })
      },
      onToggle(this: LhCollapseItemInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhCollapseItemProps
        if (props.disabled) return
        const key = getCollapseItemKey(props.name, Number(this.data.itemIndex) || 0)
        const parents = (this.getRelationNodes('../lh-collapse/lh-collapse') as
          | (WxComponentInstance & { onItemToggle?: (key: string | number) => void })[]
          | undefined) ?? []
        const collapse = parents[0]
        this.triggerEvent('click', { key })
        collapse?.onItemToggle?.(key)
      },
    },
  }
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhCollapseItemOptions())
}
