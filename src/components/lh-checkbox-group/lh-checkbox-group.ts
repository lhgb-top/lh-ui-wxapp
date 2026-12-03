/**
 * lh-checkbox-group —— 微信小程序原生 Checkbox 分组组件（M-w13）
 *
 * 【relations 协议】小程序没有 provide/inject，本组件用微信原生 relations
 * （descendant/ancestor）关联组内 lh-checkbox：子项点击回调组 toggle，
 * 组经子项 _syncGroupState 下发选中集合 / 组级禁用 / 尺寸。支持同页多分组
 * （relation 按组件树就近关联），并保留旧的「page 层维护 values」用法
 * （不写 lh-checkbox-group 标签时行为完全不变）。
 *
 * 【契约】values 计算真源 share core/checkbox（toggleCheckboxValue 不可变更新）；
 * modelValue 外部整体赋值（全选/反选）经 observers 同步并下发子项。
 */
import type { WxComponentOptions, WxComponentInstance } from '../../types/wx'
import {
  getCheckboxGroupClasses,
  isValueInGroup,
  toggleGroupValue,
} from './logic'
import type { LhCheckboxGroupSyncPayload } from './logic'
import type { LhComponentSize } from '@lh-ui/share/lib/core/shared/types'

/** 子项实例须实现的最小面（relations 下发协议） */
interface LhCheckboxChild {
  _syncGroupState(payload: LhCheckboxGroupSyncPayload): void
}

/** 组件实例（追加本组件自定义方法） */
interface LhCheckboxGroupInstance extends WxComponentInstance {
  /** relations 建立后收集到的子项（linked/unlinked 维护） */
  children: LhCheckboxChild[]
  buildViewState(): Record<string, unknown>
  syncAllChildren(): void
  makeSyncPayload(): LhCheckboxGroupSyncPayload
  toggle(value: unknown, checked: boolean): void
}

export function createLhCheckboxGroupOptions(): WxComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    relations: {
      '../lh-checkbox/lh-checkbox': {
        type: 'descendant',
        linked(this: LhCheckboxGroupInstance, target: LhCheckboxChild) {
          if (!this.children) this.children = []
          if (!this.children.includes(target)) this.children.push(target)
          // 建联即下发当前组态（子项 attached 早于组 linked 时由子项反查兜底）
          target._syncGroupState(this.makeSyncPayload())
        },
        unlinked(this: LhCheckboxGroupInstance, target: LhCheckboxChild) {
          this.children = (this.children ?? []).filter((child) => child !== target)
        },
      },
    },

    properties: {
      'model-value': { type: Array, value: [] },
      disabled: { type: Boolean, value: false },
      size: { type: String, value: 'medium' },
      name: { type: String, value: '' },
    },

    data: {
      classes: [] as string[],
      values: [] as unknown[],
      groupDisabled: false,
      groupSize: 'medium' as LhComponentSize,
    },

    observers: {
      // 外部整体赋值（全选 / 反选 / 表单回填）同步进内部集合并下发子项
      'model-value, disabled, size': function (this: LhCheckboxGroupInstance) {
        const { disabled, size } = this.properties as unknown as {
          disabled: boolean
          size: LhComponentSize
        }
        const modelValue = ((this.properties as unknown as Record<string, unknown[]>)[
          'model-value'
        ] ?? []) as unknown[]
        this.setData({
          values: modelValue,
          groupDisabled: !!disabled,
          groupSize: size || 'medium',
          classes: getCheckboxGroupClasses(),
        })
        this.syncAllChildren()
      },
    },

    lifetimes: {
      attached(this: LhCheckboxGroupInstance) {
        this.children = []
        const { disabled, size } = this.properties as unknown as {
          disabled: boolean
          size: LhComponentSize
        }
        const modelValue = ((this.properties as unknown as Record<string, unknown[]>)[
          'model-value'
        ] ?? []) as unknown[]
        this.setData({
          values: modelValue,
          groupDisabled: !!disabled,
          groupSize: size || 'medium',
          classes: getCheckboxGroupClasses(),
        })
      },
    },

    methods: {
      buildViewState(this: LhCheckboxGroupInstance) {
        return { classes: getCheckboxGroupClasses() }
      },

      makeSyncPayload(this: LhCheckboxGroupInstance): LhCheckboxGroupSyncPayload {
        return {
          values: (this.data.values as unknown[]) ?? [],
          disabled: (this.data.groupDisabled as boolean) ?? false,
          size: (this.data.groupSize as LhComponentSize) ?? 'medium',
        }
      },

      /** 全量下发组态到已建联子项（toggle / observers 共用） */
      syncAllChildren(this: LhCheckboxGroupInstance): void {
        const payload = this.makeSyncPayload()
        for (const child of this.children ?? []) {
          child._syncGroupState(payload)
        }
      },

      /** 子项点击回调：更新选中集合（share 真源）→ change 事件 → 下发子项 */
      toggle(this: LhCheckboxGroupInstance, value: unknown, checked: boolean): void {
        const values = toggleGroupValue((this.data.values as unknown[]) ?? [], value, checked)
        this.setData({ values })
        this.triggerEvent('change', { values })
        this.syncAllChildren()
      },

      /** 子项反查（组 linked 晚于子项 attached 时的兜底入口） */
      syncChild(this: LhCheckboxGroupInstance, child: LhCheckboxChild): void {
        child._syncGroupState(this.makeSyncPayload())
      },

      /** 子项命中态查询（子项建联拉初始态用） */
      isValueChecked(this: LhCheckboxGroupInstance, value: unknown): boolean {
        return isValueInGroup((this.data.values as unknown[]) ?? [], value)
      },
    },
  }
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhCheckboxGroupOptions())
}
