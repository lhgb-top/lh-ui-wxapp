/**
 * lh-radio —— 微信小程序原生 Radio 组件
 *
 * 【契约】props 与各端对齐：value / label / disabled / modelValue / type / size。
 * 选中规则（share isRadioChecked 真源）：modelValue 用 Object.is 等于该项 value。
 *
 * 【group 模式（M-w13 升级）】放进 lh-radio-group 时经微信原生 relations 关联：
 * 点击回调组 toggle，组下发当前值 / 组级禁用 / 尺寸；page 层不再需要手工
 * 透传 model-value（旧用法仍兼容）。
 */
import type { WxComponentOptions, WxComponentInstance } from '../../types/wx'
import { getRadioAria, getRadioClasses, isRadioSelected, LH_RADIO_DEFAULTS } from './logic'
import type { LhRadioProps } from './logic'
import type { LhComponentSize } from '@lh-ui/share/lib/core/shared/types'
import { normalizePropsKeys } from '../../utils/props'

/** 组态同步载荷（lh-radio-group 下发，逻辑层形态同源） */
interface GroupSyncPayload {
  modelValue: unknown
  disabled: boolean
  size: LhComponentSize
}

/** 组件实例（追加本组件自定义方法） */
interface LhRadioInstance extends WxComponentInstance {
  /** 最近一次组态（relations 下发；未入组时为 null） */
  groupState: GroupSyncPayload | null
  buildViewState(): Record<string, unknown>
  effectiveDisabled(): boolean
  effectiveSize(): LhComponentSize
  currentModelValue(): unknown
}

export function createLhRadioOptions(): WxComponentOptions {
  return {
    options: { multipleSlots: false, addGlobalClass: true, styleIsolation: 'shared' },

    relations: {
      '../lh-radio-group/lh-radio-group': {
        type: 'ancestor',
      },
    },

    properties: {
      value: { type: null, value: LH_RADIO_DEFAULTS.value },
      label: { type: String, value: LH_RADIO_DEFAULTS.label },
      disabled: { type: Boolean, value: LH_RADIO_DEFAULTS.disabled },
      'model-value': { type: null, value: LH_RADIO_DEFAULTS.modelValue },
      type: { type: String, value: LH_RADIO_DEFAULTS.type },
      size: { type: String, value: LH_RADIO_DEFAULTS.size },
    },

    data: {
      classes: [] as string[],
      selected: false,
      ariaRole: 'radio',
      ariaChecked: false,
      ariaDisabled: false,
      ariaLabel: '',
    },

    observers: {
      'value, model-value, disabled, type, size, label': function (this: LhRadioInstance) {
        this.setData(this.buildViewState())
      },
    },

    lifetimes: {
      attached(this: LhRadioInstance) {
        this.groupState = null
        this.setData(this.buildViewState())
        // relations 建联顺序可能是「子先于父」，这里主动向组拉一次初始组态；
        // 组 linked 时也会对本实例下发（双重兜底，幂等）
        const group = this.getRelationNodes('../lh-radio-group/lh-radio-group')[0] as unknown
        ;(group as { syncChild(child: LhRadioInstance): void } | undefined)?.syncChild(this)
      },
    },

    methods: {
      /** 生效禁用：自身 disabled 与组级禁用取或 */
      effectiveDisabled(this: LhRadioInstance): boolean {
        const disabled = this.properties.disabled as boolean
        return !!disabled || !!this.groupState?.disabled
      },

      /** 生效尺寸：组模式下以组下发的 size 为准（未入组用自身声明） */
      effectiveSize(this: LhRadioInstance): LhComponentSize {
        return this.groupState?.size ?? ((this.properties.size as LhComponentSize) || 'medium')
      },

      /** 生效选中值：组模式下由组下发（覆盖 model-value 属性），单项用法读属性 */
      currentModelValue(this: LhRadioInstance): unknown {
        return this.groupState ? this.groupState.modelValue : this.properties['model-value']
      },

      buildViewState(this: LhRadioInstance) {
        const props: LhRadioProps = {
          ...(normalizePropsKeys(this.properties) as unknown as LhRadioProps),
          disabled: this.effectiveDisabled(),
          modelValue: this.currentModelValue(),
          size: this.effectiveSize(),
        }
        const aria = getRadioAria(props)
        return {
          classes: getRadioClasses(props),
          selected: isRadioSelected(props),
          ariaRole: aria.role,
          ariaChecked: aria.checked,
          ariaDisabled: aria.disabled,
          ariaLabel: aria.label,
        }
      },

      onTap(this: LhRadioInstance) {
        if (this.effectiveDisabled()) return
        const { value } = this.properties as unknown as LhRadioProps
        // 组模式：回调组 toggle（组负责更新当前值并下发），不自行 setData
        const group = this.getRelationNodes('../lh-radio-group/lh-radio-group')[0] as unknown
        const groupWithToggle = group as { toggle(value: unknown): void } | undefined
        if (groupWithToggle) {
          groupWithToggle.toggle(value)
          return
        }
        // 单项 / page 层透传：change 事件回抛
        this.triggerEvent('change', { value })
      },

      /**
       * 组态下发入口（lh-radio-group 的 relations 协议）。
       * 选中态变化由组重算，视觉更新由此统一落 setData。
       */
      _syncGroupState(this: LhRadioInstance, payload: GroupSyncPayload) {
        this.groupState = payload
        this.setData(this.buildViewState())
      },
    },
  }
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhRadioOptions())
}
