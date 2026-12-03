/**
 * lh-tree 组件逻辑胶水（引 share core 纯函数）
 *
 * 【契约】与 plus / uniapp 的 Tree props 对齐（端内可行子集）：data /
 * show-checkbox / multiple / expand-on-click-node / default-*-keys /
 * check-strictly / disabled / virtual / virtual-height。事件 node-click /
 * select / check / expand。share 的 flattenTree / getNodeCheckState /
 * toggleCheckKeys / getTreeClassNames / getTreeNodeClassNames /
 * isTreeNodeLeaf / findTreeNode / computeRange（shared/virtual）是真源。
 *
 * 【端内机制】
 * - 扁平渲染：flattenTree 按 expandedKeys 展开成可见列表，缩进由内联
 *   padding-left 承载（level × 18 + 8）
 * - 虚拟化：virtual 属性开启后 scroll-view 承载 + 固定行高 34px
 *   （--lh-tree-node-height 默认值）+ share computeRange 开窗，
 *   幽灵容器撑总高，节点容器 translateY 定位
 * - 勾选框 view 自绘（lh-tree-node__checkbox--checked/indeterminate/
 *   unchecked），级联勾选走 share toggleCheckKeys
 *
 * 【端内降级登记】
 * - lazy 懒加载与 load 回调不接入（函数无法跨 properties 传递）
 * - 受控 expandedKeys / selectedKeys / checkedKeys 不接入（端内以
 *   default-*-keys 初始化的内部状态管理，change 事件供使用方同步）
 * - 键盘导航不接入（MP 无键盘事件）
 * - node 具名插槽不接入（多插槽 + 作用域参数端内表达力受限，标签自绘）
 */
import {
  flattenTree,
  getNodeCheckState,
  getTreeAria,
  getTreeClassNames,
  getTreeNodeAria,
  getTreeNodeClassNames,
  isTreeNodeLeaf,
  toggleCheckKeys,
} from '@lh-ui/share/lib/core/tree/logic'
import type { LhTreeCheckState, LhTreeNode } from '@lh-ui/share/lib/core/tree/types'
import { computeRange } from '@lh-ui/share/lib/core/shared/virtual'
import { styleToString } from '../../utils/props'

/** share 类型同名再导出：供组件层与使用方引用（真源仍在 share core） */
export type { LhTreeCheckState, LhTreeNode }

/** 树节点渲染数据 */
export interface LhTreeNodeCell {
  key: string
  label: string
  level: number
  isLeaf: boolean
  disabled: boolean
  expanded: boolean
  selected: boolean
  checkState: LhTreeCheckState
  classes: string
  indentStyle: string
  aria: LhTreeNodeAria
}

/**
 * 树项的 aria 属性包（share getTreeNodeAria 真源展平）
 *
 * role="treeitem" + aria-level（层级）+ aria-expanded（非叶子节点）+
 * aria-selected + aria-checked（showCheckbox 时：true / 'indeterminate'）+
 * aria-disabled。WXML 无法展开属性包，展平为模板可绑定的平字段；
 * 叶子节点 share 约定不输出 aria-expanded，端上展平为 false
 * （模板无法条件省略属性，同 lh-cascader 既有登记）。
 */
export interface LhTreeNodeAria {
  role: string
  level: number
  expanded: boolean
  selected: boolean
  checked: boolean | 'indeterminate'
  disabled: boolean
}

export function getTreeNodeAriaAttrs(options: {
  level: number
  isLeaf: boolean
  expanded: boolean
  selected: boolean
  checkState?: LhTreeCheckState
  disabled: boolean
}): LhTreeNodeAria {
  const aria = getTreeNodeAria({
    level: options.level,
    ...(options.isLeaf ? { leaf: true } : { expanded: options.expanded }),
    selected: options.selected,
    ...(options.checkState !== undefined
      ? {
          checked:
            options.checkState === 'checked'
              ? true
              : options.checkState === 'indeterminate'
                ? 'indeterminate'
                : false,
        }
      : {}),
    disabled: options.disabled,
  })
  return {
    role: typeof aria.role === 'string' ? String(aria.role) : 'treeitem',
    level: typeof aria['aria-level'] === 'number' ? Number(aria['aria-level']) : options.level,
    expanded: aria['aria-expanded'] === true,
    selected: aria['aria-selected'] === true,
    checked:
      aria['aria-checked'] === true || aria['aria-checked'] === 'indeterminate'
        ? (aria['aria-checked'] as true | 'indeterminate')
        : false,
    disabled: aria['aria-disabled'] === true,
  }
}

/** 树容器 role（share getTreeAria 真源：固定值 "tree"，模板直绑） */
export function getTreeAriaRole(): string {
  return String(getTreeAria().role)
}

/** 虚拟化固定行高（对齐 share --lh-tree-node-height 默认值 34px） */
export const LH_TREE_NODE_HEIGHT = 34

/** tree 组件的属性 */
export interface LhTreeProps {
  /** 树数据 */
  data: LhTreeNode[]
  /** 显示勾选框 */
  showCheckbox: boolean
  /** 多选（点击节点切换选中而非替换） */
  multiple: boolean
  /** 点击非叶子节点时展开/收起 */
  expandOnClickNode: boolean
  /** 默认展开的键 */
  defaultExpandedKeys: string[]
  /** 默认选中的键 */
  defaultSelectedKeys: string[]
  /** 默认勾选的键 */
  defaultCheckedKeys: string[]
  /** 受控展开键（非 null 时受控生效，切换仅发 update:expanded-keys） */
  expandedKeys: string[] | null
  /** 受控选中键（非 null 时受控生效，切换仅发 update:selected-keys） */
  selectedKeys: string[] | null
  /** 受控勾选键（非 null 时受控生效，切换仅发 update:checked-keys） */
  checkedKeys: string[] | null
  /** 父子勾选不联动 */
  checkStrictly: boolean
  /** 整体禁用 */
  disabled: boolean
  /** 大数据量虚拟化 */
  virtual: boolean
  /** 虚拟化 scroll-view 高度（px） */
  virtualHeight: number
}

/** 默认值与 plus / uniapp 的 withDefaults 一致（端内可行子集） */
export const LH_TREE_DEFAULTS: LhTreeProps = {
  data: [],
  showCheckbox: false,
  multiple: false,
  expandOnClickNode: false,
  defaultExpandedKeys: [],
  defaultSelectedKeys: [],
  defaultCheckedKeys: [],
  expandedKeys: null,
  selectedKeys: null,
  checkedKeys: null,
  checkStrictly: false,
  disabled: false,
  virtual: false,
  virtualHeight: 300,
}

/** 容器 class 列表（share getTreeClassNames 真源） */
export function getTreeClasses(props: LhTreeProps): string[] {
  return getTreeClassNames({ showCheckbox: props.showCheckbox })
}

/** 展开列表（share flattenTree 真源） */
export function flattenNodes(
  data: LhTreeNode[],
  expandedKeys: string[],
) {
  return flattenTree(data, expandedKeys)
}

/** 节点勾选态（share getNodeCheckState 真源） */
export function getNodeState(
  node: LhTreeNode,
  checkedKeys: string[],
  checkStrictly: boolean,
): LhTreeCheckState {
  return getNodeCheckState(node, checkedKeys, checkStrictly)
}

/** 级联勾选切换（share toggleCheckKeys 真源） */
export function toggleNodeCheck(
  data: LhTreeNode[],
  checkedKeys: string[],
  key: string,
  checkStrictly: boolean,
): string[] {
  return toggleCheckKeys(data, checkedKeys, key, { checkStrictly })
}

/** 是否叶子（share isTreeNodeLeaf 真源） */
export function isLeafNode(node: LhTreeNode): boolean {
  return isTreeNodeLeaf(node)
}

/**
 * 可见节点渲染数据（class + 缩进 + 勾选态预计算）。
 * 虚拟化模式由组件层再按 computeRange 切片。
 */
export function buildTreeNodes(
  data: LhTreeNode[],
  expandedKeys: string[],
  selectedKeys: string[],
  checkedKeys: string[],
  props: LhTreeProps,
): LhTreeNodeCell[] {
  const flat = flattenTree(data, expandedKeys)
  const expandedSet = new Set(expandedKeys)
  const selectedSet = new Set(selectedKeys)
  return flat.map((item) => {
    const state = getNodeCheckState(item.node, checkedKeys, props.checkStrictly)
    const disabled = !!item.node.disabled || props.disabled
    const expanded = expandedSet.has(item.key)
    const selected = selectedSet.has(item.key)
    return {
      key: item.key,
      label: item.node.label,
      level: item.level,
      isLeaf: item.isLeaf,
      disabled,
      expanded,
      selected,
      checkState: state,
      classes: getTreeNodeClassNames({
        expanded,
        selected,
        disabled: !!item.node.disabled,
        leaf: item.isLeaf,
      }).join(' '),
      indentStyle: styleToString({
        'padding-left': `${item.level * 18 + 8}px`,
      }),
      aria: getTreeNodeAriaAttrs({
        level: item.level,
        isLeaf: item.isLeaf,
        expanded,
        selected,
        checkState: props.showCheckbox ? state : undefined,
        disabled,
      }),
    }
  })
}

/** 虚拟视口净化：非正值退化为最小窗口，避免 computeRange 的 0 视口退化（仅渲染约 4 项） */
export function clampViewportHeight(value: number): number {
  return Number.isFinite(value) && value > 0 ? value : 1
}

/** 虚拟化开窗（share computeRange 真源，固定行高 34px） */
export function computeTreeRange(
  scrollTop: number,
  viewportHeight: number,
  total: number,
) {
  return computeRange(scrollTop, clampViewportHeight(viewportHeight), LH_TREE_NODE_HEIGHT, total)
}

/** 幽灵容器 + 偏移 style（虚拟化模式） */
export function buildVirtualStyles(range: {
  offsetY: number
  totalHeight: number
}): { phantomStyle: string; offsetStyle: string } {
  return {
    phantomStyle: styleToString({ height: `${range.totalHeight}px`, position: 'relative' }),
    offsetStyle: styleToString({
      transform: `translateY(${range.offsetY}px)`,
    }),
  }
}

/** 虚拟容器 style */
export function buildScrollStyle(height: number): string {
  return styleToString({ height: `${height}px` })
}
