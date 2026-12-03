/**
 * lh-transfer 组件逻辑胶水（引 share core 纯函数）
 *
 * 【契约】与 plus / uniapp 的 Transfer props 对齐：data / modelValue（左侧
 * 源键列表，受控）/ disabled。事件 update:model-value / change。share 的
 * partitionTransferData / toggleTransferChecked / toggleTransferCheckAll /
 * moveTransferKeys / getTransferCheckAllState / filterTransferItems /
 * getTransferClassNames / getTransferPanelClassNames 是真源。
 *
 * 【端内机制】双列 scroll-view 承载列表（MP view 无可靠溢出滚动）；
 * 勾选框内嵌本仓 lh-checkbox（view 自绘，MP 无可控原生 checkbox 样式）；
 * 搜索为弹层外页面内 input。
 *
 * 【端内降级登记】
 * - 键盘导航不接入（MP 无键盘事件）
 * - 全选框 indeterminate 半选态不接入（lh-checkbox 无该属性，'some' 态
 *   按未勾选渲染）
 * - 标题 / 移动按钮 / 搜索占位文案走 share locales（aria-label 复用）
 *
 * 【aria】share core 无 transfer 专属 aria 函数，端侧按 uniapp 端同构
 * 口径落图：列表 role=listbox + aria-multiselectable，列表项
 * role=option + aria-selected + aria-disabled，移动按钮 role=button +
 * aria-label + aria-disabled。
 */
import {
  filterTransferItems,
  getTransferCheckAllState,
  getTransferClassNames,
  getTransferPanelClassNames,
  moveTransferKeys,
  partitionTransferData,
  toggleTransferCheckAll,
  toggleTransferChecked,
} from '@lh-ui/share/lib/core/transfer/logic'
import type { LhTransferItem, LhTransferSide } from '@lh-ui/share/lib/core/transfer/types'
import { getLhText } from '../../utils/locale'

/** share 类型同名再导出：供组件层与使用方引用（真源仍在 share core） */
export type { LhTransferItem, LhTransferSide }

/** 列表项渲染数据 */
export interface LhTransferItemCell {
  key: string | number
  label: string
  disabled: boolean
  checked: boolean
  classes: string
  /** 列表项 aria（端侧口径：role=option + aria-selected + aria-disabled） */
  ariaRole: string
  ariaSelected: boolean
  ariaDisabled: boolean
}

/** transfer 组件的属性 */
export interface LhTransferProps {
  /** 全量数据 */
  data: LhTransferItem[]
  /** 左侧（源）键列表（受控） */
  modelValue: Array<string | number>
  /** 禁用 */
  disabled: boolean
}

/** 默认值与 plus / uniapp 的 withDefaults 一致 */
export const LH_TRANSFER_DEFAULTS: LhTransferProps = {
  data: [],
  modelValue: [],
  disabled: false,
}

/** 容器 class 列表（share getTransferClassNames 真源） */
export function getTransferClasses(props: LhTransferProps): string[] {
  return getTransferClassNames({ disabled: props.disabled })
}

/** 面板 class 列表（share getTransferPanelClassNames 真源） */
export function getTransferPanelClasses(side: LhTransferSide): string[] {
  return getTransferPanelClassNames(side)
}

/** 左右分区（share partitionTransferData 真源） */
export function partitionItems(
  data: LhTransferItem[],
  sourceKeys: Array<string | number>,
) {
  return partitionTransferData(data, sourceKeys)
}

/** 勾选切换（share toggleTransferChecked 真源） */
export function toggleChecked(
  checked: Array<string | number>,
  key: string | number,
): Array<string | number> {
  return toggleTransferChecked(checked, key)
}

/** 全选/全不选某侧（share toggleTransferCheckAll 真源） */
export function toggleCheckAll(
  checked: Array<string | number>,
  sideItems: LhTransferItem[],
): Array<string | number> {
  return toggleTransferCheckAll(checked, sideItems)
}

/** 移动（share moveTransferKeys 真源） */
export function moveKeys(
  sourceKeys: Array<string | number>,
  data: LhTransferItem[],
  checked: Array<string | number>,
  direction: 'left-to-right' | 'right-to-left',
): Array<string | number> {
  return moveTransferKeys(sourceKeys, data, checked, direction)
}

/** 某侧全选态（share getTransferCheckAllState 真源） */
export function getCheckAllState(
  checked: Array<string | number>,
  sideItems: LhTransferItem[],
): 'all' | 'some' | 'none' {
  return getTransferCheckAllState(checked, sideItems)
}

/** 搜索过滤（share filterTransferItems 真源，大小写不敏感） */
export function filterItems(items: LhTransferItem[], query: string): LhTransferItem[] {
  return filterTransferItems(items, query)
}

/** 列表项渲染数据（label 回退 key + class 预计算） */
export function buildTransferItemCells(
  items: LhTransferItem[],
  checked: Array<string | number>,
  disabled: boolean,
): LhTransferItemCell[] {
  return items.map((item) => {
    const isChecked = checked.includes(item.key)
    const isDisabled = !!item.disabled || disabled
    return {
      key: item.key,
      label: item.label ?? String(item.key),
      disabled: !!item.disabled,
      checked: isChecked,
      classes: [
        'lh-transfer-panel__item',
        isDisabled ? 'lh-transfer-panel__item--disabled' : '',
      ]
        .filter(Boolean)
        .join(' '),
      ariaRole: 'option',
      ariaSelected: isChecked,
      ariaDisabled: isDisabled,
    }
  })
}

/**
 * 列表面板（列表盒）的 aria 属性包（端侧口径，对齐 uniapp：
 * role="listbox" + aria-multiselectable）
 */
export interface LhTransferListboxAria {
  role: string
  multiselectable: boolean
}

export function getTransferListboxAriaAttrs(): LhTransferListboxAria {
  return { role: 'listbox', multiselectable: true }
}

/**
 * 移动按钮的 aria 属性包（端侧口径，对齐 uniapp：role="button" +
 * aria-label（share locales transfer.moveRight / moveLeft 真源） +
 * aria-disabled）
 */
export interface LhTransferMoveButtonAria {
  role: string
  label: string
  disabled: boolean
}

export function getTransferMoveButtonAria(
  direction: 'left-to-right' | 'right-to-left',
  disabled: boolean,
): LhTransferMoveButtonAria {
  return {
    role: 'button',
    label:
      direction === 'left-to-right'
        ? getLhText('transfer.moveRight', '移到右侧')
        : getLhText('transfer.moveLeft', '移到左侧'),
    disabled,
  }
}
