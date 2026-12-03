/**
 * lh-radio-group —— 微信小程序原生 Radio 分组组件（M-w13）
 *
 * 【relations 协议】与 lh-checkbox-group 同构：微信原生 relations
 * （descendant/ancestor）关联组内 lh-radio；子项点击回调组 toggle，
 * 组经子项 _syncGroupState 下发当前值 / 组级禁用 / 尺寸。支持同页多分组，
 * 并保留旧的「page 层透传 model-value」用法（不写 lh-radio-group 标签时
 * 行为完全不变）。
 *
 * 【契约】选中判定真源 share core/radio（isRadioChecked，Object.is）。
 */
import type { WxComponentOptions, WxComponentInstance } from '../../types/wx'
import { getRadioGroupClasses, isGroupValueSelected } from './logic'
import type { LhRadioGroupSyncPayload } from './logic'
import type { LhComponentSize } from '@lh-ui/share/lib/core/shared/types'

/** 子项实例须实现的最小面（relations 下发协议） */
interface LhRadioChild {
  _syncGroupState(payload: LhRadioGroupSyncPayload): void
}

/** 组件实例（追加本组件自定义方法） */
interface LhRadioGroupInstance extends WxComponentInstance {
  /** relations 建立后收集到的子项（linked/unlinked 维护） */
  children: LhRadioChild[]
  makeSyncPayload(): LhRadioGroupSyncPayload
  syncAllChildren(): void
  toggle(value: unknown): void
}

export function createLhRadioGroupOptions(): WxComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    relations: {
      '../lh-radio/lh-radio': {
        type: 'descendant',
        linked(this: LhRadioGroupInstance, target: LhRadioChild) {
          if (!this.children) this.children = []
          if (!this.children.includes(target)) this.children.push(target)
          // 建联即下发当前组态（子项 attached 早于组 linked 时由子项反查兜底）
          target._syncGroupState(this.makeSyncPayload())
        },
        unlinked(this: LhRadioGroupInstance, target: LhRadioChild) {
          this.children = (this.children ?? []).filter((child) => child !== target)
        },
      },
    },

    properties: {
      'model-value': { type: null, value: undefined },
      disabled: { type: Boolean, value: false },
      size: { type: String, value: 'medium' },
      name: { type: String, value: '' },
    },

    data: {
      classes: [] as string[],
      groupValue: undefined as unknown,
      groupDisabled: false,
      groupSize: 'medium' as LhComponentSize,
    },

    observers: {
      'model-value, disabled, size': function (this: LhRadioGroupInstance) {
        const { disabled, size } = this.properties as unknown as {
          disabled: boolean
          size: LhComponentSize
        }
        const modelValue = (this.properties as unknown as Record<string, unknown>)[
          'model-value'
        ]
        this.setData({
          groupValue: modelValue,
          groupDisabled: !!disabled,
          groupSize: size || 'medium',
          classes: getRadioGroupClasses(),
        })
        this.syncAllChildren()
      },
    },

    lifetimes: {
      attached(this: LhRadioGroupInstance) {
        this.children = []
        const { disabled, size } = this.properties as unknown as {
          disabled: boolean
          size: LhComponentSize
        }
        const modelValue = (this.properties as unknown as Record<string, unknown>)[
          'model-value'
        ]
        this.setData({
          groupValue: modelValue,
          groupDisabled: !!disabled,
          groupSize: size || 'medium',
          classes: getRadioGroupClasses(),
        })
      },
    },

    methods: {
      makeSyncPayload(this: LhRadioGroupInstance): LhRadioGroupSyncPayload {
        return {
          modelValue: this.data.groupValue,
          disabled: (this.data.groupDisabled as boolean) ?? false,
          size: (this.data.groupSize as LhComponentSize) ?? 'medium',
        }
      },

      /** 全量下发组态到已建联子项（toggle / observers 共用） */
      syncAllChildren(this: LhRadioGroupInstance): void {
        const payload = this.makeSyncPayload()
        for (const child of this.children ?? []) {
          child._syncGroupState(payload)
        }
      },

      /** 子项点击回调：单选切换（重复点选同一项不触发 change）→ 下发子项 */
      toggle(this: LhRadioGroupInstance, value: unknown): void {
        if (isGroupValueSelected(this.data.groupValue, value)) return
        this.setData({ groupValue: value })
        this.triggerEvent('change', { value })
        this.syncAllChildren()
      },

      /** 子项反查（组 linked 晚于子项 attached 时的兜底入口） */
      syncChild(this: LhRadioGroupInstance, child: LhRadioChild): void {
        child._syncGroupState(this.makeSyncPayload())
      },

      /** 子项选中态查询（子项建联拉初始态用） */
      isValueSelected(this: LhRadioGroupInstance, value: unknown): boolean {
        return isGroupValueSelected(this.data.groupValue, value)
      },
    },
  }
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhRadioGroupOptions())
}
