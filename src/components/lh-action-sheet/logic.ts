/**
 * lh-action-sheet 组件逻辑胶水（引 share core/action-sheet 纯函数）
 *
 * 【契约】share `core/action-sheet` 是跨端真源：props 归一
 * （resolveActionSheetProps）、items 归一（normalizeActionSheetItems）、
 * 分组（groupActionSheetItems：相邻同 group 划分一组，组间分隔线）、
 * 禁用判定（isActionSheetItemEnabled）、遮罩关闭判定（canCloseActionSheet，
 * 对齐 dialog 口径）、取消按钮渲染判定（showActionSheetCancel：显式空串
 * 隐藏）、根 / 项级类名（getActionSheetClassNames /
 * getActionSheetItemClassNames）、无障碍标签（getActionSheetAria）全在
 * share logic。本层只做视图状态映射：端侧 props → 类名 / 分组视图序列 /
 * 取消按钮文案 / 无障碍标签（wxml 无法调函数，由 setData 直传模板渲染）。
 *
 * 【端内差异（登记）】遮罩由本端 overlay 体系承载（构建期内联补丁
 * .lh-action-sheet__overlay，同 dialog 的 catchtouchmove 滚动锁口径）；
 * cancel-text 缺省文案走 share locales（getLhText('actionSheet.cancel', ...)，
 * 语言包未命中回退「取消」）；select / cancel / update:model-value 事件
 * 由组件层 triggerEvent 承载（share 不含事件）。
 */
import {
  canCloseActionSheet,
  getActionSheetAria,
  getActionSheetClassNames,
  getActionSheetItemClassNames,
  groupActionSheetItems,
  isActionSheetItemEnabled,
  normalizeActionSheetItems,
  resolveActionSheetProps,
  showActionSheetCancel,
} from '@lh-ui/share/lib/core/action-sheet/logic'
import type { LhActionSheetItem, LhActionSheetProps } from './types'
import {
  LH_ACTION_SHEET_CANCEL_FALLBACK,
  LH_ACTION_SHEET_DEFAULTS,
} from './types'
import { getLhText } from '../../utils/locale'

export type { LhActionSheetProps, LhActionSheetItem } from './types'

/** 项视图（wxml wx:for 消费；raw 回传 select 事件 detail） */
export interface LhActionSheetItemView {
  /** 项级类名（lh-action-sheet__item [--disabled] [--danger]） */
  classes: string[]
  /** 展示名称 */
  name: string
  /** 二级说明 */
  subname: string
  /** 是否渲染二级说明 */
  showSubname: boolean
  /** 是否可点（禁用项不触发 select） */
  enabled: boolean
  /** 全局下标（跨分组连续，select 事件 detail 回传） */
  index: number
  /** 自定义字面量色（'danger' 走 --danger 修饰类，其余内联落到文案节点） */
  color: string
  /** 自定义色内联样式（color 非 'danger' 且非空时生成） */
  itemStyle: string
  /** 原始项数据（select 事件 detail 回传） */
  raw: LhActionSheetItem
}

/** 根视图状态（wxml 绑定；索引签名供 setData 直传） */
export interface LhActionSheetViewState {
  [key: string]: unknown
  /** 是否渲染（受控 model-value 归一） */
  visible: boolean
  /** 根类名（lh-action-sheet [--visible] [--safe-area]） */
  classes: string[]
  /** 分组视图序列（相邻同 group 一组，组间分隔线） */
  groups: LhActionSheetItemView[][]
  /** 取消按钮是否渲染（显式空串隐藏） */
  showCancel: boolean
  /** 取消按钮文案（cancel-text 缺省走 locales 兜底「取消」） */
  cancelLabel: string
  /** 无障碍标签（标题优先，缺省 'lh-action-sheet'） */
  ariaLabel: string
}

/**
 * 构建根视图状态：显隐 / 类名 / 分组视图序列 / 取消按钮 / 无障碍标签。
 *
 * cancel-text 为 null（未传）时走 share locales 兜底「取消」，显式空串
 * 隐藏取消按钮（share showActionSheetCancel 真源）；项级字面色 'danger'
 * 走 --danger 修饰类，其余字面量色经 itemStyle 内联落到文案节点。
 */
export function createLhActionSheetViewState(props: LhActionSheetProps): LhActionSheetViewState {
  const resolved = resolveActionSheetProps({
    ...props,
    modelValue: props.modelValue ?? undefined,
    cancelText: props.cancelText ?? undefined,
  })
  const visible = Boolean(props.modelValue)
  const items = normalizeActionSheetItems(props.items)
  let cursor = 0
  const groups = groupActionSheetItems(items).map((group) =>
    group.map((item) => {
      const danger = item.color === 'danger'
      const view: LhActionSheetItemView = {
        classes: getActionSheetItemClassNames(item),
        name: item.name,
        subname: item.subname ?? '',
        showSubname: item.subname != null && item.subname !== '',
        enabled: isActionSheetItemEnabled(item),
        index: cursor++,
        color: item.color ?? '',
        itemStyle:
          item.color && !danger ? `color: ${item.color};` : '',
        raw: item,
      }
      return view
    }),
  )

  const cancelText = props.cancelText ?? LH_ACTION_SHEET_DEFAULTS.cancelText
  const cancelLabel =
    cancelText ?? getLhText('actionSheet.cancel', LH_ACTION_SHEET_CANCEL_FALLBACK)

  return {
    visible,
    classes: getActionSheetClassNames({
      visible,
      safeAreaInsetBottom: resolved.safeAreaInsetBottom,
    }),
    groups,
    showCancel: showActionSheetCancel(cancelText ?? undefined),
    cancelLabel,
    ariaLabel: getActionSheetAria(resolved.title || undefined),
  }
}

/** 遮罩点击是否允许关闭（share canCloseActionSheet 真源） */
export function canCloseByMask(props: LhActionSheetProps): boolean {
  return canCloseActionSheet(
    { closeOnClickMask: props.closeOnClickMask ?? LH_ACTION_SHEET_DEFAULTS.closeOnClickMask },
    'maskClick',
  )
}
