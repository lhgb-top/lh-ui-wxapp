/**
 * lh-segmented —— 分段控制器
 *
 * 结构对齐 share styles/segmented：选项序列 + 选中滑块（纯 CSS 过渡）。
 */
import type { WxComponentOptions, WxComponentInstance } from '../../types/wx'
import {
  getSegmentedClasses,
  getSegmentedItemAriaAttrs,
  getSegmentedItemClasses,
  getSegmentedOptions,
  getSegmentedRootAria,
  LH_SEGMENTED_DEFAULTS,
} from './logic'
import type { LhSegmentedProps } from './logic'
import type { LhSegmentedNormalized } from '@lh-ui/share/lib/core/segmented/types'
import { normalizePropsKeys } from '../../utils/props'

interface LhSegmentedInstance extends WxComponentInstance {
  buildViewState(): void
}

export function createLhSegmentedOptions(): WxComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      'model-value': { type: null, value: LH_SEGMENTED_DEFAULTS.modelValue },
      options: { type: Array, value: LH_SEGMENTED_DEFAULTS.options },
      disabled: { type: Boolean, value: LH_SEGMENTED_DEFAULTS.disabled },
      block: { type: Boolean, value: LH_SEGMENTED_DEFAULTS.block },
    },

    data: {
      classes: [] as string[],
      items: [] as Array<{
        item: LhSegmentedNormalized
        itemClasses: string[]
        itemAria: { role: string; checked: boolean; disabled: boolean }
      }>,
      selectedIndex: -1,
      ariaRole: 'radiogroup',
      ariaDisabled: false,
    },

    observers: {
      'model-value, options, disabled, block': function (this: LhSegmentedInstance) {
        const props = getProps(this)
        const aria = getSegmentedRootAria(props)
        this.setData({ classes: getSegmentedClasses(props), ariaRole: aria.role, ariaDisabled: aria.disabled })
        this.buildViewState()
      },
    },

    lifetimes: {
      attached(this: LhSegmentedInstance) {
        const props = getProps(this)
        const aria = getSegmentedRootAria(props)
        this.setData({ classes: getSegmentedClasses(props), ariaRole: aria.role, ariaDisabled: aria.disabled })
        this.buildViewState()
      },
    },

    methods: {
      buildViewState(this: LhSegmentedInstance) {
        const props = getProps(this)
        const normalized = getSegmentedOptions(props.options ?? [])
        const items = normalized.map((item) => {
          const selected = item.value === props.modelValue
          return {
            item,
            itemClasses: getSegmentedItemClasses(item, selected),
            itemAria: getSegmentedItemAriaAttrs(item, selected),
          }
        })
        this.setData({
          items,
          selectedIndex: normalized.findIndex((item) => item.value === props.modelValue),
        })
      },
      onItemClick(this: LhSegmentedInstance, event: { currentTarget?: { dataset?: { value?: string | number } } }) {
        const props = getProps(this)
        if (props.disabled) return
        const value = event.currentTarget?.dataset?.value
        const normalized = getSegmentedOptions(props.options ?? [])
        const target = normalized.find((item) => item.value === value)
        if (!target || target.disabled) return
        if (target.value === props.modelValue) return
        this.triggerEvent('update:model-value', { value: target.value })
        this.triggerEvent('change', { value: target.value })
      },
    },
  }
}

function getProps(instance: LhSegmentedInstance): LhSegmentedProps {
  return normalizePropsKeys(instance.properties) as unknown as LhSegmentedProps
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhSegmentedOptions())
}
