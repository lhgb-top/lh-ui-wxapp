/**
 * lh-checkbox —— 微信小程序原生 Checkbox 组件
 *
 * 【契约】props 与各端对齐：value / label / disabled / checked / indeterminate /
 * size。两种用法：
 *   1. 单项受控：使用方维护 checked，监听 bind:change 回写
 *   2. group 模式（M-w13 升级）：放进 lh-checkbox-group，经微信原生 relations
 *      关联——点击回调组 toggle，组下发选中集合 / 组级禁用 / 尺寸；
 *      page 层不再需要手工维护 values 数组（旧用法仍兼容）
 */
import type { WxComponentOptions, WxComponentInstance } from '../../types/wx'
import { getCheckboxAria, getCheckboxClasses, isValueChecked, LH_CHECKBOX_DEFAULTS } from './logic'
import type { LhCheckboxProps } from './logic'
import type { LhComponentSize } from '@lh-ui/share/lib/core/shared/types'

/** 组态同步载荷（lh-checkbox-group 下发，逻辑层形态同源） */
interface GroupSyncPayload {
  values: unknown[]
  disabled: boolean
  size: LhComponentSize
}

/** 组件实例（追加本组件自定义方法） */
interface LhCheckboxInstance extends WxComponentInstance {
  /** 最近一次组态（relations 下发；未入组时为 null） */
  groupState: GroupSyncPayload | null
  buildViewState(): Record<string, unknown>
  effectiveDisabled(): boolean
  effectiveSize(): LhComponentSize
  currentChecked(): boolean
}

export function createLhCheckboxOptions(): WxComponentOptions {
  return {
    options: { multipleSlots: false, addGlobalClass: true, styleIsolation: 'shared' },

    relations: {
      '../lh-checkbox-group/lh-checkbox-group': {
        type: 'ancestor',
      },
    },

    properties: {
      value: { type: null, value: LH_CHECKBOX_DEFAULTS.value },
      label: { type: String, value: LH_CHECKBOX_DEFAULTS.label },
      disabled: { type: Boolean, value: LH_CHECKBOX_DEFAULTS.disabled },
      checked: { type: Boolean, value: LH_CHECKBOX_DEFAULTS.checked },
      indeterminate: { type: Boolean, value: LH_CHECKBOX_DEFAULTS.indeterminate },
      size: { type: String, value: LH_CHECKBOX_DEFAULTS.size },
    },

    data: {
      classes: [] as string[],
      ariaRole: 'checkbox',
      ariaChecked: false,
      ariaDisabled: false,
      ariaLabel: '',
    },

    observers: {
      'checked, disabled, indeterminate, size, label': function (this: LhCheckboxInstance) {
        this.setData(this.buildViewState())
      },
    },

    lifetimes: {
      attached(this: LhCheckboxInstance) {
        this.groupState = null
        this.setData(this.buildViewState())
        // relations 建联顺序可能是「子先于父」，这里主动向组拉一次初始组态；
        // 组 linked 时也会对本实例下发（双重兜底，幂等）
        const group = this.getRelationNodes('../lh-checkbox-group/lh-checkbox-group')[0] as
          | unknown
          | undefined
        ;(group as { syncChild(child: LhCheckboxInstance): void } | undefined)?.syncChild(this)
      },
    },

    methods: {      /** 生效禁用：自身 disabled 与组级禁用取或 */
      effectiveDisabled(this: LhCheckboxInstance): boolean {
        const disabled = this.properties.disabled as boolean
        return !!disabled || !!this.groupState?.disabled
      },

      /** 生效尺寸：组模式下以组下发的 size 为准（未入组用自身声明） */
      effectiveSize(this: LhCheckboxInstance): LhComponentSize {
        return this.groupState?.size ?? ((this.properties.size as LhComponentSize) || 'medium')
      },

      /** 生效选中态：组模式下由组集合计算（Object.is 真源在 share），单项用法读属性 */
      currentChecked(this: LhCheckboxInstance): boolean {
        if (this.groupState) {
          const value = this.properties.value
          if (value !== undefined) {
            return isValueChecked(this.groupState.values, value)
          }
        }
        return !!this.properties.checked
      },

      buildViewState(this: LhCheckboxInstance) {
        const props: LhCheckboxProps = {
          ...(this.properties as unknown as LhCheckboxProps),
          disabled: this.effectiveDisabled(),
          checked: this.currentChecked(),
          size: this.effectiveSize(),
        }
        const aria = getCheckboxAria(props)
        return {
          classes: getCheckboxClasses(props),
          ariaRole: aria.role,
          ariaChecked: aria.checked,
          ariaDisabled: aria.disabled,
          ariaLabel: aria.label,
        }
      },

      onTap(this: LhCheckboxInstance) {
        if (this.effectiveDisabled()) return
        const { value } = this.properties as unknown as LhCheckboxProps
        const next = !this.currentChecked()
        // 组模式（须有 value）：回调组 toggle（组负责更新集合并下发），不自行 setData
        const group = this.getRelationNodes('../lh-checkbox-group/lh-checkbox-group')[0] as
          | unknown
          | undefined
        const groupWithToggle = group as { toggle(value: unknown, checked: boolean): void } | undefined
        if (groupWithToggle && value !== undefined) {
          groupWithToggle.toggle(value, next)
          return
        }
        // 单项受控：本地翻转 + change 事件回抛
        this.setData({ checked: next, ...this.buildViewState() })
        this.triggerEvent('change', { checked: next, value })
      },

      /**
       * 组态下发入口（lh-checkbox-group 的 relations 协议）。
       * 集合变化经组重算 checked，点击后的视觉更新由此统一落 setData。
       */
      _syncGroupState(this: LhCheckboxInstance, payload: GroupSyncPayload) {
        this.groupState = payload
        this.setData(this.buildViewState())
      },
    },
  }
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhCheckboxOptions())
}
