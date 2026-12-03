/**
 * lh-tree —— 树形控件
 *
 * 扁平渲染（flattenTree 按展开键展开），缩进由内联 padding 承载；
 * 虚拟化模式 scroll-view + 固定行高 34px 开窗。勾选框 view 自绘，
 * 级联勾选走 share toggleCheckKeys。
 */
import type { WxComponentOptions, WxComponentInstance } from '../../types/wx'
import {
  buildScrollStyle,
  buildTreeNodes,
  buildVirtualStyles,
  computeTreeRange,
  getTreeClasses,
  LH_TREE_DEFAULTS,
  toggleNodeCheck,
} from './logic'
import type { LhTreeNode, LhTreeNodeAria, LhTreeProps } from './logic'
import { normalizePropsKeys } from '../../utils/props'

interface LhTreeInstance extends WxComponentInstance {
  buildViewState(): void
  toggleExpand(key: string): void
  toggleCheck(key: string): void
  toggleSelect(key: string): void
  getEffectiveExpandedKeys(): string[]
  getEffectiveSelectedKeys(): string[]
  getEffectiveCheckedKeys(): string[]
}

export function createLhTreeOptions(): WxComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      data: { type: Array, value: LH_TREE_DEFAULTS.data },
      'show-checkbox': { type: Boolean, value: LH_TREE_DEFAULTS.showCheckbox },
      multiple: { type: Boolean, value: LH_TREE_DEFAULTS.multiple },
      'expand-on-click-node': { type: Boolean, value: LH_TREE_DEFAULTS.expandOnClickNode },
      'default-expanded-keys': { type: Array, value: LH_TREE_DEFAULTS.defaultExpandedKeys },
      'default-selected-keys': { type: Array, value: LH_TREE_DEFAULTS.defaultSelectedKeys },
      'default-checked-keys': { type: Array, value: LH_TREE_DEFAULTS.defaultCheckedKeys },
      'expanded-keys': { type: null, value: LH_TREE_DEFAULTS.expandedKeys },
      'selected-keys': { type: null, value: LH_TREE_DEFAULTS.selectedKeys },
      'checked-keys': { type: null, value: LH_TREE_DEFAULTS.checkedKeys },
      'check-strictly': { type: Boolean, value: LH_TREE_DEFAULTS.checkStrictly },
      disabled: { type: Boolean, value: LH_TREE_DEFAULTS.disabled },
      virtual: { type: Boolean, value: LH_TREE_DEFAULTS.virtual },
      'virtual-height': { type: Number, value: LH_TREE_DEFAULTS.virtualHeight },
    },

    data: {
      classes: [] as string[],
      showCheckbox: false,
      nodes: [] as Array<{
        key: string
        label: string
        level: number
        isLeaf: boolean
        disabled: boolean
        expanded: boolean
        selected: boolean
        checkState: string
        classes: string
        indentStyle: string
      }>,
      expandedKeys: [] as string[],
      selectedKeys: [] as string[],
      checkedKeys: [] as string[],
      initialized: false,
      scrollTop: 0,
      visibleNodes: [] as Array<{
        key: string
        label: string
        level: number
        isLeaf: boolean
        disabled: boolean
        expanded: boolean
        selected: boolean
        checkState: string
        classes: string
        indentStyle: string
        aria: LhTreeNodeAria
      }>,
      phantomStyle: '',
      offsetStyle: '',
      scrollStyle: '',
      hasVirtualWindow: false,
    },

    observers: {
      'data, show-checkbox, multiple, disabled, check-strictly, virtual, virtual-height, expanded-keys, selected-keys, checked-keys': function (
        this: LhTreeInstance,
      ) {
        this.buildViewState()
      },
    },

    lifetimes: {
      attached(this: LhTreeInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhTreeProps
        if (
          props.virtual &&
          !(Number(props.virtualHeight) > 0)
        ) {
          console.warn('[lh-tree] virtual 模式下 virtual-height 应为正数（px），当前值将导致容器高度为 0')
        }
        // default-*-keys 仅在首次挂载时作为内部状态初值（与 plus 非受控口径一致）
        this.setData({
          initialized: true,
          expandedKeys: ((props.defaultExpandedKeys ?? []) as string[]).slice(),
          selectedKeys: ((props.defaultSelectedKeys ?? []) as string[]).slice(),
          checkedKeys: ((props.defaultCheckedKeys ?? []) as string[]).slice(),
          scrollStyle: buildScrollStyle(props.virtualHeight),
        })
        this.buildViewState()
      },
    },

    methods: {
      buildViewState(this: LhTreeInstance) {
        if (!this.data.initialized) return
        const props = normalizePropsKeys(this.properties) as unknown as LhTreeProps
        const nodes = buildTreeNodes(
          (props.data ?? []) as LhTreeNode[],
          this.getEffectiveExpandedKeys(),
          this.getEffectiveSelectedKeys(),
          this.getEffectiveCheckedKeys(),
          props,
        )
        this.setData({
          classes: getTreeClasses(props),
          // kebab 属性 wxml 不可直接引用，镜像到 data（AGENTS.md properties 键归一口径）
          showCheckbox: props.showCheckbox,
          nodes,
          scrollStyle: buildScrollStyle(props.virtualHeight),
        })
        if (props.virtual) {
          // 虚拟化：固定行高开窗（WXML 无 slice 表达式，窗口切片在逻辑层完成）
          const range = computeTreeRange(
            Number(this.data.scrollTop) || 0,
            props.virtualHeight,
            nodes.length,
          )
          const { phantomStyle, offsetStyle } = buildVirtualStyles(range)
          this.setData({
            visibleNodes: nodes.slice(range.start, range.end),
            phantomStyle,
            offsetStyle,
            hasVirtualWindow: true,
          })
        } else {
          this.setData({ visibleNodes: nodes, hasVirtualWindow: false })
        }
      },
      onScroll(this: LhTreeInstance, event: { detail?: { scrollTop?: number } }) {
        const props = normalizePropsKeys(this.properties) as unknown as LhTreeProps
        if (!props.virtual) return
        const scrollTop = event.detail?.scrollTop ?? 0
        // 相邻帧抖动出的相同值直接丢弃（与 virtual-list / table 同口径）
        if (scrollTop === Number(this.data.scrollTop)) return
        const nodes = (this.data.nodes ?? []) as Array<{ key: string }>
        const range = computeTreeRange(scrollTop, props.virtualHeight, nodes.length)
        const { phantomStyle, offsetStyle } = buildVirtualStyles(range)
        this.setData({
          scrollTop,
          visibleNodes: nodes.slice(range.start, range.end),
          phantomStyle,
          offsetStyle,
        })
      },
      /** 展开箭头点击 */
      onArrowTap(
        this: LhTreeInstance,
        event: { currentTarget?: { dataset?: { key?: string } } },
      ) {
        const key = event.currentTarget?.dataset?.key
        if (key) this.toggleExpand(key)
      },
      toggleExpand(this: LhTreeInstance, key: string) {
        const props = normalizePropsKeys(this.properties) as unknown as LhTreeProps
        const expanded = this.getEffectiveExpandedKeys()
        const next = expanded.includes(key)
          ? expanded.filter((k) => k !== key)
          : [...expanded, key]
        // 受控时仅发事件（视图由 expanded-keys observer 驱动）；非受控同步内部态
        if (props.expandedKeys == null) {
          this.setData({ expandedKeys: next }, () => this.buildViewState())
        }
        this.triggerEvent('update:expanded-keys', { value: next })
        this.triggerEvent('expand', { key, expanded: next.includes(key), expandedKeys: next })
      },
      /** 勾选框点击 */
      onCheckboxTap(
        this: LhTreeInstance,
        event: { currentTarget?: { dataset?: { key?: string } } },
      ) {
        const props = normalizePropsKeys(this.properties) as unknown as LhTreeProps
        if (props.disabled || !props.showCheckbox) return
        const key = event.currentTarget?.dataset?.key
        if (key) this.toggleCheck(key)
      },
      toggleCheck(this: LhTreeInstance, key: string) {
        const props = normalizePropsKeys(this.properties) as unknown as LhTreeProps
        const next = toggleNodeCheck(
          (props.data ?? []) as LhTreeNode[],
          this.getEffectiveCheckedKeys(),
          key,
          props.checkStrictly,
        )
        // 受控时仅发事件（视图由 checked-keys observer 驱动）；非受控同步内部态
        if (props.checkedKeys == null) {
          this.setData({ checkedKeys: next }, () => this.buildViewState())
        }
        this.triggerEvent('update:checked-keys', { value: next })
        this.triggerEvent('check', { key, checkedKeys: next })
      },
      /** 节点行点击：选中（expand-on-click-node 时同时展开） */
      onNodeTap(
        this: LhTreeInstance,
        event: { currentTarget?: { dataset?: { key?: string; leaf?: string } } },
      ) {
        const props = normalizePropsKeys(this.properties) as unknown as LhTreeProps
        if (props.disabled) return
        const { key, leaf } = event.currentTarget?.dataset ?? {}
        if (!key) return
        if (props.expandOnClickNode && leaf !== '1') this.toggleExpand(key)
        this.toggleSelect(key)
      },
      toggleSelect(this: LhTreeInstance, key: string) {
        const props = normalizePropsKeys(this.properties) as unknown as LhTreeProps
        const selected = this.getEffectiveSelectedKeys()
        let next: string[]
        if (props.multiple) {
          next = selected.includes(key)
            ? selected.filter((k) => k !== key)
            : [...selected, key]
        } else {
          next = selected.includes(key) ? [] : [key]
        }
        // 受控时仅发事件（视图由 selected-keys observer 驱动）；非受控同步内部态
        if (props.selectedKeys == null) {
          this.setData({ selectedKeys: next }, () => this.buildViewState())
        }
        this.triggerEvent('update:selected-keys', { value: next })
        this.triggerEvent('select', { key, selectedKeys: next })
        this.triggerEvent('node-click', { key })
      },
      /** 受控 / 非受控统一读取（受控 props 非 null 优先） */
      getEffectiveExpandedKeys(this: LhTreeInstance): string[] {
        const props = normalizePropsKeys(this.properties) as unknown as LhTreeProps
        return (props.expandedKeys ?? (this.data.expandedKeys ?? [])) as string[]
      },
      getEffectiveSelectedKeys(this: LhTreeInstance): string[] {
        const props = normalizePropsKeys(this.properties) as unknown as LhTreeProps
        return (props.selectedKeys ?? (this.data.selectedKeys ?? [])) as string[]
      },
      getEffectiveCheckedKeys(this: LhTreeInstance): string[] {
        const props = normalizePropsKeys(this.properties) as unknown as LhTreeProps
        return (props.checkedKeys ?? (this.data.checkedKeys ?? [])) as string[]
      },
      noop() {},
    },
  }
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhTreeOptions())
}
