/**
 * lh-table —— 表格
 *
 * MP 形态（对齐 uniapp 的 MP 分支）：外层 scroll-view（scroll-x）整表
 * 横向滚动 → 内层定宽 view → 表头 + 表体 scroll-view（scroll-y）。
 * 虚拟滚动（height 属性）开窗渲染；多级表头 grid 定位；筛选面板
 * root-portal 承载 + 两帧度量。
 */
import type { WxComponentOptions, WxComponentInstance } from '../../types/wx'
import {
  buildFilterPanel,
  buildMaskStyle,
  buildPopperStyle,
  buildTableView,
  findFilterColumn,
  getInitialPopperStyle,
  getTableViewportFallback,
  isVirtualMode,
  LH_TABLE_DEFAULTS,
  nextSortState,
  toggleDraftValue,
} from './logic'
import type {
  LhTableColumn,
  LhTableProps,
  LhTableSortOrder,
} from './logic'
import { normalizePropsKeys } from '../../utils/props'
import { measureRect, measurePageRect, getWindowViewport } from '../../utils/measure'
import { nextLhZIndex } from '../../utils/overlay'
import { getLhText, onLhLocaleChange } from '../../utils/locale'
import { computePosition } from '@lh-ui/share/lib/core/shared/popper'

interface LhTableInstance extends WxComponentInstance {
  bodyId: string
  filterSeq: number
  initialized: boolean
  buildScheduled: boolean
  localeUnsubscribe: (() => void) | undefined
  buildViewState(): void
  buildTexts(): void
  scheduleBuild(): void
  measureViewport(): Promise<void>
  openFilter(column: LhTableColumn): void
  closeFilter(): void
  positionFilterPanel(): Promise<void>
  getEffectiveFilteredValues(): Record<string, Array<string | number>>
}

/** 实例唯一 id 序号 */
let tableSeq = 0

export function createLhTableOptions(): WxComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      data: { type: Array, value: LH_TABLE_DEFAULTS.data },
      columns: { type: Array, value: LH_TABLE_DEFAULTS.columns },
      height: { type: null, value: LH_TABLE_DEFAULTS.height },
      'max-height': { type: null, value: LH_TABLE_DEFAULTS.maxHeight },
      'row-height': { type: Number, value: LH_TABLE_DEFAULTS.rowHeight },
      stripe: { type: Boolean, value: LH_TABLE_DEFAULTS.stripe },
      border: { type: Boolean, value: LH_TABLE_DEFAULTS.border },
      size: { type: String, value: LH_TABLE_DEFAULTS.size },
      'row-key': { type: String, value: LH_TABLE_DEFAULTS.rowKey },
      'default-sort-prop': { type: String, value: LH_TABLE_DEFAULTS.defaultSortProp },
      'default-sort-order': { type: String, value: LH_TABLE_DEFAULTS.defaultSortOrder },
      'default-filtered-values': { type: Object, value: LH_TABLE_DEFAULTS.defaultFilteredValues },
      'filtered-values': { type: null, value: LH_TABLE_DEFAULTS.filteredValues },
    },

    data: {
      classes: [] as string[],
      headerRows: [] as Array<
        Array<{
          key: string
          label: string
          classes: string
          style: string
          sortable: boolean
          sortIcon: string
          sortActive: boolean
          showFilter: boolean
          filterTriggerId: string
          filterActive: boolean
          prop: string
        }>
      >,
      rows: [] as Array<{
        key: string | number
        classes: string
        style: string
        cells: Array<{ key: string; text: string; classes: string; style: string }>
      }>,
      headerStyle: '',
      gridRowStyle: '',
      bodyStyle: '',
      mpInnerStyle: '',
      totalHeight: 0,
      windowStyle: '',
      hasRows: false,
      isVirtual: false,
      initialized: false,
      sortProp: undefined as string | undefined,
      sortOrder: undefined as LhTableSortOrder | undefined,
      filteredValues: {} as Record<string, Array<string | number>>,
      scrollTop: 0,
      viewportHeight: 0,
      // 文案（share 语言包真源，locale 变更时重算；见 utils/locale.ts）
      texts: {
        empty: '暂无数据',
        filterReset: '重置',
        filterConfirm: '确定',
      },
      // 筛选面板
      filterPanelVisible: false,
      filterPanelStyle: getInitialPopperStyle(),
      filterPanelProp: null as string | null,
      filterMultiple: true,
      filterOptions: [] as Array<{
        key: string
        text: string
        value: string | number
        checked: boolean
        classes: string
      }>,
      draftValues: [] as Array<string | number>,
      maskStyle: '',
      portalZIndex: 0,
    },

    observers: {
      // height / max-height 变化后旧度量失效：回到数值兜底（ready 后重新度量）
      'height, max-height': function (this: LhTableInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhTableProps
        this.setData({ viewportHeight: getTableViewportFallback(props) })
        this.buildViewState()
      },
      'data, columns, row-height, stripe, border, size, row-key, filtered-values':
        function (this: LhTableInstance) {
          this.buildViewState()
        },
    },

    lifetimes: {
      attached(this: LhTableInstance) {
        tableSeq += 1
        this.filterSeq = tableSeq
        this.bodyId = 'lh-table-body-' + tableSeq
        this.buildScheduled = false
        const props = normalizePropsKeys(this.properties) as unknown as LhTableProps
        if (props.height != null && typeof props.height === 'number' && !(props.height > 0)) {
          console.warn('[lh-table] height 为数值时应为正数（px），当前值将导致表体高度为 0')
        }
        // default-* 属性仅在首次挂载时作为内部状态初值（非受控口径）
        const defaultProps = props.defaultSortProp
        const defaultOrder = props.defaultSortOrder as LhTableSortOrder | undefined
        const defaultFiltered = (props.defaultFilteredValues ?? {}) as Record<
          string,
          Array<string | number>
        >
        this.setData({
          initialized: true,
          viewportHeight: getTableViewportFallback(props),
          sortProp: defaultProps || undefined,
          sortOrder: defaultOrder,
          filteredValues: defaultFiltered,
        })
        this.buildTexts()
        // locale 变更 → 文案重算（订阅一次，detached 退订）
        this.localeUnsubscribe = onLhLocaleChange(() => this.buildTexts())
        this.buildViewState()
        // 度量须在 ready 之后（attached 阶段节点尚未布局，量到 null）
      },
      ready(this: LhTableInstance) {
        void this.measureViewport()
      },
      detached(this: LhTableInstance) {
        this.localeUnsubscribe?.()
        this.localeUnsubscribe = undefined
      },
    },

    methods: {
      /** 文案重算（share 语言包真源） */
      buildTexts(this: LhTableInstance) {
        this.setData({
          texts: {
            empty: getLhText('table.empty', '暂无数据'),
            filterReset: getLhText('table.filterReset', '重置'),
            filterConfirm: getLhText('table.filterConfirm', '确定'),
          },
        })
      },
      buildViewState(this: LhTableInstance) {
        if (!this.data.initialized) return
        const props = normalizePropsKeys(this.properties) as unknown as LhTableProps
        const view = buildTableView(
          props,
          {
            sortProp: this.data.sortProp as string | undefined,
            sortOrder: this.data.sortOrder as LhTableSortOrder | undefined,
            // 受控 filtered-values 非 null 时优先（视图由 observer 驱动）
            filteredValues: (this.getEffectiveFilteredValues()) as Record<
              string,
              Array<string | number>
            >,
          scrollTop: Number(this.data.scrollTop) || 0,
          viewportHeight:
            Number(this.data.viewportHeight) || getTableViewportFallback(props),
        },
          this.filterSeq,
        )
        this.setData({
          classes: view.classes,
          headerRows: view.headerRows,
          rows: view.rows,
          headerStyle: view.headerStyle,
          gridRowStyle: view.gridRowStyle,
          bodyStyle: view.bodyStyle,
          mpInnerStyle: view.mpInnerStyle,
          totalHeight: view.totalHeight,
          windowStyle: view.windowStyle,
          hasRows: view.hasRows,
          isVirtual: view.virtual,
        })
        // 筛选面板打开期间同步草稿视图
        if (this.data.filterPanelVisible) {
          this.setData({
            filterOptions: (
              this.data.filterOptions as Array<{ value: string | number }>
            ).map((option) => ({
              ...option,
              checked: (this.data.draftValues as Array<string | number>).includes(
                option.value,
              ),
            })),
          })
        }
      },
      async measureViewport(this: LhTableInstance) {
        if (!isVirtualMode(
          normalizePropsKeys(this.properties) as unknown as LhTableProps,
        )) {
          return
        }
        const rect = await measureRect(this, `#${this.bodyId}`)
        if (rect && rect.height) {
          if (rect.height !== Number(this.data.viewportHeight)) {
            this.setData({ viewportHeight: rect.height })
            this.buildViewState()
          }
        }
      },
      onBodyScroll(
        this: LhTableInstance,
        event: { detail?: { scrollTop?: number } },
      ) {
        const props = normalizePropsKeys(this.properties) as unknown as LhTableProps
        if (!isVirtualMode(props)) return
        const scrollTop = event.detail?.scrollTop ?? 0
        if (scrollTop === Number(this.data.scrollTop)) return
        // 滚动事件高频触发：先更新游标，重建合并到下一帧（帧级去抖）
        this.setData({ scrollTop: Number(scrollTop) })
        this.scheduleBuild()
      },
      /** 帧级合并构建（滚动高频事件不逐帧全量重算） */
      scheduleBuild(this: LhTableInstance) {
        if (this.buildScheduled) return
        this.buildScheduled = true
        const flush = (): void => {
          this.buildScheduled = false
          this.buildViewState()
        }
        if (typeof wx !== 'undefined' && typeof wx.nextTick === 'function') {
          wx.nextTick(flush)
        } else {
          setTimeout(flush, 16)
        }
      },
      /** 排序触发（表头格点击） */
      onSortTap(
        this: LhTableInstance,
        event: { currentTarget?: { dataset?: { prop?: string } } },
      ) {
        const props = normalizePropsKeys(this.properties) as unknown as LhTableProps
        const prop = event.currentTarget?.dataset?.prop
        if (!prop) return
        const column = findFilterColumn(props.columns as LhTableColumn[], prop)
        if (!column?.sortable) return
        const next = nextSortState(
          column,
          this.data.sortProp as string | undefined,
          this.data.sortOrder as LhTableSortOrder | undefined,
        )
        this.setData({ sortProp: next.prop, sortOrder: next.order }, () =>
          this.buildViewState(),
        )
        this.triggerEvent('sort-change', { prop, order: next.order })
      },
      /** 筛选触发器点击（打开 / 关闭面板） */
      onFilterTriggerTap(
        this: LhTableInstance,
        event: { currentTarget?: { dataset?: { prop?: string } } },
      ) {
        const props = normalizePropsKeys(this.properties) as unknown as LhTableProps
        const prop = event.currentTarget?.dataset?.prop
        if (!prop) return
        const column = findFilterColumn(props.columns as LhTableColumn[], prop)
        if (!column?.filters?.length) return
        if (this.data.filterPanelVisible && this.data.filterPanelProp === prop) {
          this.closeFilter()
          return
        }
        this.openFilter(column)
      },
      openFilter(this: LhTableInstance, column: LhTableColumn) {
        const current = this.getEffectiveFilteredValues()
        const zIndex = nextLhZIndex()
        const panel = buildFilterPanel(column, current[column.prop] ?? [])
        this.setData(
          {
            filterPanelVisible: true,
            filterPanelProp: column.prop,
            filterMultiple: column.filterMultiple !== false,
            filterOptions: panel?.options ?? [],
            draftValues: [...(current[column.prop] ?? [])],
            filterPanelStyle: getInitialPopperStyle(),
            maskStyle: buildMaskStyle(zIndex),
            portalZIndex: zIndex + 1,
          },
          () => {
            this.buildViewState()
            void this.positionFilterPanel()
          },
        )
      },
      closeFilter(this: LhTableInstance) {
        if (!this.data.filterPanelVisible) return
        this.setData({
          filterPanelVisible: false,
          filterPanelProp: null,
          filterPanelStyle: getInitialPopperStyle(),
        })
      },
      async positionFilterPanel(this: LhTableInstance) {
        const prop = String(this.data.filterPanelProp ?? '')
        const triggerId = `lh-table-filter-${this.filterSeq}-${prop}`
        const [trigger, panel] = await Promise.all([
          measureRect(this, `#${triggerId}`),
          measurePageRect('#lh-table-filter-panel'),
        ])
        if (!trigger || !panel) {
          console.error('[lh-table] 筛选面板度量失败，关闭面板保持状态一致')
          this.closeFilter()
          return
        }
        const position = computePosition(trigger, panel, getWindowViewport(), {
          placement: 'bottom-start',
        })
        this.setData({
          filterPanelStyle: buildPopperStyle(
            position.top,
            position.left,
            Number(this.data.portalZIndex),
          ),
        })
      },
      onMaskTap(this: LhTableInstance) {
        this.closeFilter()
      },
      noop() {},
      /** 筛选选项点击（多选切换 / 单选直选） */
      onFilterOptionTap(
        this: LhTableInstance,
        event: { currentTarget?: { dataset?: { value?: string | number } } },
      ) {
        const value = event.currentTarget?.dataset?.value
        if (value === undefined) return
        if (this.data.filterMultiple) {
          this.setData(
            {
              draftValues: toggleDraftValue(
                (this.data.draftValues as Array<string | number>).slice(),
                value,
              ),
            },
            () => this.buildViewState(),
          )
        } else {
          this.setData({ draftValues: [value] }, () => this.buildViewState())
        }
      },
      onFilterConfirm(this: LhTableInstance) {
        const prop = String(this.data.filterPanelProp ?? '')
        if (!prop) return
        const filtered = {
          ...this.getEffectiveFilteredValues(),
          [prop]: [...(this.data.draftValues as Array<string | number>)],
        }
        // 受控时仅发事件（视图由 filtered-values observer 驱动）；非受控同步内部态
        if ((normalizePropsKeys(this.properties) as unknown as LhTableProps).filteredValues == null) {
          this.setData({ filteredValues: filtered })
        }
        this.triggerEvent('update:filtered-values', { value: filtered })
        this.triggerEvent('filter-change', {
          prop,
          values: [...(this.data.draftValues as Array<string | number>)],
        })
        this.closeFilter()
        this.buildViewState()
      },
      onFilterReset(this: LhTableInstance) {
        const prop = String(this.data.filterPanelProp ?? '')
        if (!prop) return
        const filtered = {
          ...this.getEffectiveFilteredValues(),
          [prop]: [] as Array<string | number>,
        }
        if ((normalizePropsKeys(this.properties) as unknown as LhTableProps).filteredValues == null) {
          this.setData({ draftValues: [], filteredValues: filtered })
        }
        this.triggerEvent('update:filtered-values', { value: filtered })
        this.triggerEvent('filter-change', { prop, values: [] })
        this.closeFilter()
        this.buildViewState()
      },
      /** 受控 / 非受控统一读取（受控 filtered-values 非 null 优先） */
      getEffectiveFilteredValues(
        this: LhTableInstance,
      ): Record<string, Array<string | number>> {
        const props = normalizePropsKeys(this.properties) as unknown as LhTableProps
        if (props.filteredValues != null) {
          return props.filteredValues as Record<string, Array<string | number>>
        }
        return (this.data.filteredValues ?? {}) as Record<string, Array<string | number>>
      },
      /** 行点击 */
      onRowTap(
        this: LhTableInstance,
        event: { currentTarget?: { dataset?: { row?: string } } },
      ) {
        const key = event.currentTarget?.dataset?.row
        if (key === undefined) return
        const numeric = Number(key)
        this.triggerEvent('row-click', { row: Number.isNaN(numeric) ? key : numeric })
      },
    },
  }
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhTableOptions())
}
