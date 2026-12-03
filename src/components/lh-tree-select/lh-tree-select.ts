/**
 * lh-tree-select —— 树选择器
 *
 * 触发器（回显 / 占位 / 箭头）+ 内嵌 lh-tree 面板（root-portal 承载）。
 * 树形渲染 / 勾选级联全部由 lh-tree 消费 core/tree 纯函数，本组件零拷贝。
 *
 * 【aria】触发器落 role=combobox + aria-expanded + aria-haspopup=tree +
 * aria-controls + aria-label（端侧口径对齐 uniapp，logic 层展平）；
 * 树本体的节点 aria 由 lh-tree 承载。
 */
import type { WxComponentOptions, WxComponentInstance } from '../../types/wx'
import {
  buildMaskStyle,
  buildPopperStyle,
  getInitialPopperStyle,
  getSelectedKeys,
  getTreeSelectDisplayText,
  getTreeSelectPlaceholder,
  getTreeSelectTriggerAriaAttrs,
  getTreeSelectTriggerLabel,
  LH_TREE_SELECT_DEFAULTS,
} from './logic'
import type { LhTreeNode, LhTreeSelectProps } from './logic'
import { normalizePropsKeys } from '../../utils/props'
import { getWindowViewport, measurePageRect, measureRect } from '../../utils/measure'
import { nextLhZIndex } from '../../utils/overlay'
import { computePosition } from '@lh-ui/share/lib/core/shared/popper'

interface LhTreeSelectInstance extends WxComponentInstance {
  triggerId: string
  panelId: string
  buildViewState(): void
  openPanel(): void
  closePanel(): void
  positionPanel(): Promise<void>
}

/** 实例唯一 id 序号 */
let treeSelectSeq = 0

export function createLhTreeSelectOptions(): WxComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      data: { type: Array, value: LH_TREE_SELECT_DEFAULTS.data },
      'model-value': { type: null, value: LH_TREE_SELECT_DEFAULTS.modelValue },
      multiple: { type: Boolean, value: LH_TREE_SELECT_DEFAULTS.multiple },
      disabled: { type: Boolean, value: LH_TREE_SELECT_DEFAULTS.disabled },
      placeholder: { type: String, value: LH_TREE_SELECT_DEFAULTS.placeholder },
    },

    data: {
      displayText: '',
      displayPlaceholder: '',
      innerVisible: false,
      selectedKeys: [] as string[],
      popperStyle: getInitialPopperStyle(),
      maskStyle: '',
      portalZIndex: 0,
      // 触发器 aria（端侧口径，对齐 uniapp）
      ariaRole: 'combobox',
      ariaExpanded: false,
      ariaHaspopup: 'tree',
      ariaControls: '',
      ariaLabel: '',
    },

    observers: {
      'data, model-value, multiple, disabled, placeholder': function (
        this: LhTreeSelectInstance,
      ) {
        this.buildViewState()
      },
    },

    lifetimes: {
      attached(this: LhTreeSelectInstance) {
        treeSelectSeq += 1
        const seq = treeSelectSeq
        this.triggerId = `lh-tree-select-trigger-${seq}`
        this.panelId = `lh-tree-select-panel-${seq}`
        this.setData({ ariaLabel: getTreeSelectTriggerLabel() })
        this.buildViewState()
      },
    },

    methods: {
      buildViewState(this: LhTreeSelectInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhTreeSelectProps
        const keys = getSelectedKeys(props.modelValue)
        this.setData({
          displayText: getTreeSelectDisplayText(
            (props.data ?? []) as LhTreeNode[],
            props.modelValue,
          ),
          displayPlaceholder: getTreeSelectPlaceholder(props),
          selectedKeys: keys,
        })
      },
      onTriggerTap(this: LhTreeSelectInstance) {
        if (this.data.innerVisible) this.closePanel()
        else this.openPanel()
      },
      openPanel(this: LhTreeSelectInstance) {
        if (this.data.innerVisible) return
        const props = normalizePropsKeys(this.properties) as unknown as LhTreeSelectProps
        if (props.disabled) return
        const zIndex = nextLhZIndex()
        const triggerAria = getTreeSelectTriggerAriaAttrs(true, this.panelId)
        this.setData(
          {
            innerVisible: true,
            popperStyle: getInitialPopperStyle(),
            maskStyle: buildMaskStyle(zIndex),
            portalZIndex: zIndex + 1,
            ariaRole: triggerAria.role,
            ariaExpanded: triggerAria.expanded,
            ariaHaspopup: triggerAria.haspopup,
            ariaControls: triggerAria.controls,
          },
          () => {
            void this.positionPanel()
          },
        )
      },
      closePanel(this: LhTreeSelectInstance) {
        if (!this.data.innerVisible) return
        const triggerAria = getTreeSelectTriggerAriaAttrs(false)
        this.setData({
          innerVisible: false,
          popperStyle: getInitialPopperStyle(),
          ariaRole: triggerAria.role,
          ariaExpanded: triggerAria.expanded,
          ariaHaspopup: triggerAria.haspopup,
          ariaControls: triggerAria.controls,
        })
      },
      async positionPanel(this: LhTreeSelectInstance) {
        const [trigger, panel] = await Promise.all([
          measureRect(this, `#${this.triggerId}`),
          measurePageRect(`#${this.panelId}`),
        ])
        if (!trigger || !panel) {
          console.error('[lh-tree-select] 面板度量失败，保持隐藏')
          return
        }
        const position = computePosition(trigger, panel, getWindowViewport(), {
          placement: 'bottom',
        })
        this.setData({
          popperStyle: buildPopperStyle(
            position.top,
            position.left,
            trigger.width ?? 0,
            Number(this.data.portalZIndex),
          ),
        })
      },
      onMaskTap(this: LhTreeSelectInstance) {
        this.closePanel()
      },
      noop() {},
      /** 树选中事件：单选消费（点节点即替换选中并关闭） */
      onTreeSelect(this: LhTreeSelectInstance, event: { detail?: { key?: string } }) {
        const props = normalizePropsKeys(this.properties) as unknown as LhTreeSelectProps
        if (props.multiple) return
        const key = event.detail?.key
        const value = key ?? ''
        this.triggerEvent('update:model-value', { value })
        this.triggerEvent('change', { value })
        this.buildViewState()
        this.closePanel()
      },
      /** 树勾选事件：多选消费（值为勾选键数组） */
      onTreeCheck(
        this: LhTreeSelectInstance,
        event: { detail?: { checkedKeys?: string[] } },
      ) {
        const props = normalizePropsKeys(this.properties) as unknown as LhTreeSelectProps
        if (!props.multiple) return
        const value = event.detail?.checkedKeys ?? []
        this.triggerEvent('update:model-value', { value })
        this.triggerEvent('change', { value })
        this.buildViewState()
      },
    },
  }
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhTreeSelectOptions())
}
