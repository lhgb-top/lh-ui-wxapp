/**
 * lh-transfer —— 穿梭框
 *
 * 双列面板（左源 / 右目标）各带全选头 + 搜索 + scroll-view 列表，
 * 中间双向移动按钮。勾选框内嵌本仓 lh-checkbox。
 */
import type { WxComponentOptions, WxComponentInstance } from '../../types/wx'
import {
  buildTransferItemCells,
  filterItems,
  getCheckAllState,
  getTransferClasses,
  getTransferListboxAriaAttrs,
  getTransferPanelClasses,
  LH_TRANSFER_DEFAULTS,
  moveKeys,
  partitionItems,
  toggleCheckAll,
  toggleChecked,
} from './logic'
import type { LhTransferItem, LhTransferItemCell, LhTransferProps } from './logic'
import { normalizePropsKeys } from '../../utils/props'
import { getLhText, onLhLocaleChange } from '../../utils/locale'

interface LhTransferInstance extends WxComponentInstance {
  localeUnsubscribe: (() => void) | undefined
  buildViewState(): void
  buildTexts(): void
  toggleItem(key: string | number): void
  checkAll(side: 'left' | 'right'): void
  move(direction: 'left-to-right' | 'right-to-left'): void
}

export function createLhTransferOptions(): WxComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      data: { type: Array, value: LH_TRANSFER_DEFAULTS.data },
      'model-value': { type: Array, value: LH_TRANSFER_DEFAULTS.modelValue },
      disabled: { type: Boolean, value: LH_TRANSFER_DEFAULTS.disabled },
    },

    data: {
      classes: [] as string[],
      leftPanelClasses: [] as string[],
      rightPanelClasses: [] as string[],
      texts: {
        sourceTitle: '源列表',
        targetTitle: '目标列表',
        searchPlaceholder: '搜索',
        moveRight: '移到右侧',
        moveLeft: '移到左侧',
      },
      leftCells: [] as LhTransferItemCell[],
      rightCells: [] as LhTransferItemCell[],
      checkedKeys: [] as Array<string | number>,
      leftQuery: '',
      rightQuery: '',
      leftAllChecked: false,
      rightAllChecked: false,
      leftIndeterminate: false,
      rightIndeterminate: false,
      leftCheckedCount: 0,
      rightCheckedCount: 0,
      leftCount: 0,
      rightCount: 0,
      leftAllDisabled: false,
      rightAllDisabled: false,
      // 列表面板 aria（端侧口径：role=listbox + aria-multiselectable）
      listboxRole: 'listbox',
      listboxMultiselectable: true,
    },

    observers: {
      'data, model-value, disabled': function (this: LhTransferInstance) {
        this.buildViewState()
      },
    },

    lifetimes: {
      attached(this: LhTransferInstance) {
        this.buildTexts()
        // locale 变更 → 文案重算（订阅一次，detached 退订）
        this.localeUnsubscribe = onLhLocaleChange(() => this.buildTexts())
        this.buildViewState()
      },
      detached(this: LhTransferInstance) {
        this.localeUnsubscribe?.()
        this.localeUnsubscribe = undefined
      },
    },

    methods: {
      /** 文案重算（share 语言包真源；aria-label 复用同一文案） */
      buildTexts(this: LhTransferInstance) {
        const listbox = getTransferListboxAriaAttrs()
        this.setData({
          texts: {
            sourceTitle: getLhText('transfer.sourceTitle', '源列表'),
            targetTitle: getLhText('transfer.targetTitle', '目标列表'),
            searchPlaceholder: getLhText('transfer.searchPlaceholder', '搜索'),
            moveRight: getLhText('transfer.moveRight', '移到右侧'),
            moveLeft: getLhText('transfer.moveLeft', '移到左侧'),
          },
          listboxRole: listbox.role,
          listboxMultiselectable: listbox.multiselectable,
        })
      },
      buildViewState(this: LhTransferInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhTransferProps
        const data = (props.data ?? []) as LhTransferItem[]
        const sourceKeys = (props.modelValue ?? []) as Array<string | number>
        const { left, right } = partitionItems(data, sourceKeys)
        const checked = (this.data.checkedKeys ?? []) as Array<string | number>
        const set = new Set(checked)
        const countSide = (items: LhTransferItem[]) =>
          items.filter((item) => set.has(item.key)).length
        const filteredLeft = filterItems(left, String(this.data.leftQuery ?? ''))
        const filteredRight = filterItems(right, String(this.data.rightQuery ?? ''))
        const leftState = getCheckAllState(checked, filteredLeft)
        const rightState = getCheckAllState(checked, filteredRight)
        this.setData({
          classes: getTransferClasses(props),
          leftPanelClasses: getTransferPanelClasses('left'),
          rightPanelClasses: getTransferPanelClasses('right'),
          leftCells: buildTransferItemCells(filteredLeft, checked, props.disabled),
          rightCells: buildTransferItemCells(filteredRight, checked, props.disabled),
          leftAllChecked: leftState === 'all',
          rightAllChecked: rightState === 'all',
          // some 态经 lh-checkbox 的 indeterminate 呈现半选（M-w11 批次四）
          leftIndeterminate: leftState === 'some',
          rightIndeterminate: rightState === 'some',
          leftCheckedCount: countSide(left),
          rightCheckedCount: countSide(right),
          leftCount: left.length,
          rightCount: right.length,
          leftAllDisabled: props.disabled || filteredLeft.length === 0,
          rightAllDisabled: props.disabled || filteredRight.length === 0,
        })
      },
      toggleItem(this: LhTransferInstance, key: string | number) {
        const checked = toggleChecked(
          (this.data.checkedKeys ?? []) as Array<string | number>,
          key,
        )
        this.setData({ checkedKeys: checked }, () => this.buildViewState())
      },
      /** 列表项行点击 / 内嵌 checkbox change 共用入口 */
      onItemTap(
        this: LhTransferInstance,
        event: { currentTarget?: { dataset?: { key?: string | number } } },
      ) {
        const props = normalizePropsKeys(this.properties) as unknown as LhTransferProps
        if (props.disabled) return
        const key = event.currentTarget?.dataset?.key
        if (key === undefined) return
        this.toggleItem(key)
      },
      onItemCheck(
        this: LhTransferInstance,
        event: { currentTarget?: { dataset?: { key?: string | number } }; detail?: { checked?: boolean } },
      ) {
        const props = normalizePropsKeys(this.properties) as unknown as LhTransferProps
        if (props.disabled) return
        const key = event.currentTarget?.dataset?.key
        if (key === undefined) return
        void event.detail
        this.toggleItem(key)
      },
      checkAll(this: LhTransferInstance, side: 'left' | 'right') {
        const props = normalizePropsKeys(this.properties) as unknown as LhTransferProps
        if (props.disabled) return
        const data = (props.data ?? []) as LhTransferItem[]
        const sourceKeys = (props.modelValue ?? []) as Array<string | number>
        const { left, right } = partitionItems(data, sourceKeys)
        const sideItems =
          side === 'left'
            ? filterItems(left, String(this.data.leftQuery ?? ''))
            : filterItems(right, String(this.data.rightQuery ?? ''))
        const checked = toggleCheckAll(
          (this.data.checkedKeys ?? []) as Array<string | number>,
          sideItems,
        )
        this.setData({ checkedKeys: checked }, () => this.buildViewState())
      },
      onCheckAllTap(
        this: LhTransferInstance,
        event: { currentTarget?: { dataset?: { side?: string } } },
      ) {
        const side = event.currentTarget?.dataset?.side
        if (side === 'left' || side === 'right') this.checkAll(side)
      },
      onQueryInput(
        this: LhTransferInstance,
        event: { currentTarget?: { dataset?: { side?: string } }; detail?: { value?: string } },
      ) {
        const side = event.currentTarget?.dataset?.side
        const query = event.detail?.value ?? ''
        if (side === 'left') this.setData({ leftQuery: query }, () => this.buildViewState())
        else if (side === 'right') this.setData({ rightQuery: query }, () => this.buildViewState())
      },
      move(this: LhTransferInstance, direction: 'left-to-right' | 'right-to-left') {
        const props = normalizePropsKeys(this.properties) as unknown as LhTransferProps
        if (props.disabled) return
        const data = (props.data ?? []) as LhTransferItem[]
        const checked = (this.data.checkedKeys ?? []) as Array<string | number>
        if (checked.length === 0) return
        const sourceKeys = (props.modelValue ?? []) as Array<string | number>
        const next = moveKeys(sourceKeys, data, checked, direction)
        this.triggerEvent('update:model-value', { value: next })
        this.triggerEvent('change', { value: next, direction })
        this.setData({ checkedKeys: [] }, () => this.buildViewState())
      },
      onMoveTap(
        this: LhTransferInstance,
        event: { currentTarget?: { dataset?: { direction?: string } } },
      ) {
        const direction = event.currentTarget?.dataset?.direction
        if (direction === 'left-to-right' || direction === 'right-to-left') {
          this.move(direction)
        }
      },
    },
  }
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhTransferOptions())
}
