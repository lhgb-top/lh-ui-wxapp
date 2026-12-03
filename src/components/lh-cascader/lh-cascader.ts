/**
 * lh-cascader —— 级联选择器
 *
 * 结构对齐 share styles/cascader：触发器（路径文案 + 箭头 + 清除）+
 * 弹层（搜索结果或每列一个 scroll-view 的面板，root-portal 承载）+
 * 页内透明遮罩。点击列项展开下一级；叶子节点（或 checkStrictly 任意级）
 * 触发选择。
 *
 * 【aria】触发器落 aria-expanded + aria-haspopup="listbox" + aria-controls
 * （share getCascaderTriggerAria 真源，logic 层展平）；列项另落
 * aria-expanded / aria-selected / aria-disabled（getCascaderItemAria 同口径，
 * 端上面板项数据已承载，直绑）。
 */
import type { WxComponentOptions, WxComponentInstance } from '../../types/wx'
import {
  buildMaskStyle,
  buildPopperStyle,
  buildCascaderTags,
  findCascaderPath,
  getCascaderClasses,
  getCascaderColumns,
  getCascaderDisplayText,
  getCascaderTriggerAriaAttrs,
  getInitialPopperStyle,
  LH_CASCADER_DEFAULTS,
  multiPathsToValues,
  searchCascaderNodes,
  toggleCascaderMultiPath,
} from './logic'
import type { LhCascaderProps } from './logic'
import type {
  LhCascaderNode,
  LhCascaderPanelItem,
} from '@lh-ui/share/lib/core/cascader/types'
import { normalizePropsKeys } from '../../utils/props'
import { expandLastValue } from '@lh-ui/share/lib/core/cascader/logic'
import { getWindowViewport, measurePageRect, measureRect } from '../../utils/measure'
import { nextLhZIndex } from '../../utils/overlay'
import { computePosition } from '@lh-ui/share/lib/core/shared/popper'

interface LhCascaderInstance extends WxComponentInstance {
  triggerId: string
  panelId: string
  buildViewState(): void
  openPanel(): void
  closePanel(): void
  positionPanel(): Promise<void>
  emitSelect(values: Array<string | number>): void
}

/** 实例唯一 id 序号 */
let cascaderSeq = 0

export function createLhCascaderOptions(): WxComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      'model-value': { type: Array, value: LH_CASCADER_DEFAULTS.modelValue },
      options: { type: Array, value: LH_CASCADER_DEFAULTS.options },
      size: { type: String, value: LH_CASCADER_DEFAULTS.size },
      disabled: { type: Boolean, value: LH_CASCADER_DEFAULTS.disabled },
      clearable: { type: Boolean, value: LH_CASCADER_DEFAULTS.clearable },
      placeholder: { type: String, value: LH_CASCADER_DEFAULTS.placeholder },
      readonly: { type: Boolean, value: LH_CASCADER_DEFAULTS.readonly },
      'show-all-levels': { type: Boolean, value: LH_CASCADER_DEFAULTS.showAllLevels },
      'check-strictly': { type: Boolean, value: LH_CASCADER_DEFAULTS.checkStrictly },
      'emit-path': { type: Boolean, value: LH_CASCADER_DEFAULTS.emitPath },
      multiple: { type: Boolean, value: LH_CASCADER_DEFAULTS.multiple },
      cascading: { type: Boolean, value: LH_CASCADER_DEFAULTS.cascading },
      separator: { type: String, value: LH_CASCADER_DEFAULTS.separator },
      'collapse-tags': { type: Boolean, value: LH_CASCADER_DEFAULTS.collapseTags },
      filterable: { type: Boolean, value: LH_CASCADER_DEFAULTS.filterable },
      'item-config': { type: Object, value: LH_CASCADER_DEFAULTS.itemConfig },
      placement: { type: String, value: LH_CASCADER_DEFAULTS.placement },
    },

    data: {
      classes: [] as string[],
      displayText: '',
      // 多选态（uniapp multiSelected 同构）：路径数组集合 + 触发器标签视图
      multiSelectedPaths: [] as Array<Array<string | number>>,
      tags: [] as string[],
      tagMoreCount: 0,
      innerVisible: false,
      keyword: '',
      expandedValues: [] as Array<string | number>,
      columns: [] as LhCascaderPanelItem[][],
      searchResults: [] as Array<{ path: string; values: Array<string | number> }>,
      popperStyle: getInitialPopperStyle(),
      maskStyle: '',
      portalZIndex: 0,
      ariaExpanded: false,
      ariaHaspopup: 'listbox',
      ariaControls: '',
    },

    observers: {
      'model-value, options, size, disabled, clearable, placeholder, show-all-levels, check-strictly, emit-path, separator, cascading':
        function (this: LhCascaderInstance) {
          this.buildViewState()
        },
    },

    lifetimes: {
      attached(this: LhCascaderInstance) {
        cascaderSeq += 1
        const seq = cascaderSeq
        this.triggerId = `lh-cascader-trigger-${seq}`
        this.panelId = `lh-cascader-panel-${seq}`
        this.buildViewState()
      },
    },

    methods: {
      buildViewState(this: LhCascaderInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhCascaderProps
        // 多选：受控 model-value 反解路径集合（uniapp watch modelValue 同构）
        let multiSelectedPaths = (this.data.multiSelectedPaths ?? []) as Array<
          Array<string | number>
        >
        if (props.multiple) {
          const values = (props.modelValue ?? []) as Array<string | number>
          const options = (props.options ?? []) as LhCascaderNode[]
          const selectedKeys = multiPathsToValues(multiSelectedPaths)
          const sameAsModel =
            values.length === selectedKeys.length &&
            values.every((v, i) => v === selectedKeys[i])
          if (!sameAsModel) {
            multiSelectedPaths = values.map((v) => {
              const expanded = expandLastValue(options, v, props.itemConfig ?? {})
              return (expanded ?? [v]) as Array<string | number>
            })
          }
        }
        const tagView = props.multiple
          ? buildCascaderTags(props, multiSelectedPaths)
          : { tags: [], moreCount: 0 }
        if (this.data.innerVisible) {
          // 打开期间重算面板列（expansion 状态保留在 expandedValues）
          this.setData({
            classes: getCascaderClasses(props, true),
            displayText: getCascaderDisplayText(props),
            multiSelectedPaths,
            tags: tagView.tags,
            tagMoreCount: tagView.moreCount,
            columns: getCascaderColumns(
              (props.options ?? []) as LhCascaderNode[],
              (this.data.expandedValues ?? []) as Array<string | number>,
              props.itemConfig,
            ),
          })
        } else {
          this.setData({
            classes: getCascaderClasses(props, false),
            displayText: getCascaderDisplayText(props),
            multiSelectedPaths,
            tags: tagView.tags,
            tagMoreCount: tagView.moreCount,
          })
        }
      },
      onTriggerTap(this: LhCascaderInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhCascaderProps
        if (props.disabled || props.readonly) return
        if (this.data.innerVisible) this.closePanel()
        else this.openPanel()
      },
      openPanel(this: LhCascaderInstance) {
        if (this.data.innerVisible) return
        const zIndex = nextLhZIndex()
        const aria = getCascaderTriggerAriaAttrs(true, this.panelId)
        this.setData(
          {
            innerVisible: true,
            keyword: '',
            expandedValues: [],
            searchResults: [],
            popperStyle: getInitialPopperStyle(),
            maskStyle: buildMaskStyle(zIndex),
            portalZIndex: zIndex + 1,
            ariaExpanded: aria.expanded,
            ariaHaspopup: aria.haspopup,
            ariaControls: aria.controls,
          },
          () => {
            this.buildViewState()
            void this.positionPanel()
          },
        )
      },
      closePanel(this: LhCascaderInstance) {
        if (!this.data.innerVisible) return
        const aria = getCascaderTriggerAriaAttrs(false)
        this.setData({
          innerVisible: false,
          popperStyle: getInitialPopperStyle(),
          ariaExpanded: aria.expanded,
          ariaHaspopup: aria.haspopup,
          ariaControls: aria.controls,
        })
      },
      async positionPanel(this: LhCascaderInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhCascaderProps
        const [trigger, panel] = await Promise.all([
          measureRect(this, `#${this.triggerId}`),
          measurePageRect(`#${this.panelId}`),
        ])
        if (!trigger || !panel) {
          console.error('[lh-cascader] 面板度量失败，保持隐藏')
          return
        }
        const position = computePosition(trigger, panel, getWindowViewport(), {
          placement: props.placement,
        })
        this.setData({
          popperStyle: buildPopperStyle(position.top, position.left, Number(this.data.portalZIndex)),
        })
      },
      onMaskTap(this: LhCascaderInstance) {
        this.closePanel()
      },
      noop() {},
      onKeywordInput(this: LhCascaderInstance, event: { detail?: { value?: string } }) {
        const keyword = event.detail?.value ?? ''
        const props = normalizePropsKeys(this.properties) as unknown as LhCascaderProps
        const results = keyword
          ? searchCascaderNodes(
              (props.options ?? []) as LhCascaderNode[],
              keyword,
              props.itemConfig,
            )
          : []
        this.setData({
          keyword,
          searchResults: results.map((result) => ({
            path: result.pathLabels.join(props.separator),
            values: result.path,
          })),
        })
      },
      /** 搜索结果点击：直接选中该路径 */
      onSearchResultTap(
        this: LhCascaderInstance,
        event: { currentTarget?: { dataset?: { index?: number } } },
      ) {
        const index = event.currentTarget?.dataset?.index
        const results = this.data.searchResults as Array<{
          path: string
          values: Array<string | number>
        }>
        if (typeof index !== 'number' || !results[index]) return
        this.emitSelect([...results[index].values])
      },
      /** 列项点击：展开下一级或触发选择 */
      onColumnItemTap(
        this: LhCascaderInstance,
        event: {
          currentTarget?: {
            dataset?: { column?: number; value?: string | number; leaf?: boolean }
          }
        },
      ) {
        const props = normalizePropsKeys(this.properties) as unknown as LhCascaderProps
        const { column, value, leaf } = event.currentTarget?.dataset ?? {}
        if (value === undefined || typeof column !== 'number') return
        const expandedValues = (this.data.expandedValues ?? []) as Array<string | number>
        const nextExpanded = [...expandedValues.slice(0, column), value]
        const isLeaf = leaf === true || String(leaf) === 'true'
        this.setData({ expandedValues: nextExpanded })
        this.buildViewState()
        if (isLeaf || props.checkStrictly) {
          this.emitSelect([...nextExpanded])
        }
      },
      emitSelect(this: LhCascaderInstance, values: Array<string | number>) {
        const props = normalizePropsKeys(this.properties) as unknown as LhCascaderProps
        const options = (props.options ?? []) as LhCascaderNode[]
        const path = findCascaderPath(options, values, props.itemConfig)
        // 多选：切换路径集合（uniapp selectNode 同构），面板不关闭；值发末级数组
        if (props.multiple) {
          const { next } = toggleCascaderMultiPath(
            (this.data.multiSelectedPaths ?? []) as Array<Array<string | number>>,
            values,
          )
          const emitValue = multiPathsToValues(next)
          this.setData({ multiSelectedPaths: next })
          this.triggerEvent('update:model-value', { value: emitValue })
          this.triggerEvent('change', { value: emitValue, path: path?.nodes ?? [] })
          this.buildViewState()
          return
        }
        const emitValue = props.emitPath ? values : [values[values.length - 1]]
        this.triggerEvent('update:model-value', { value: emitValue })
        this.triggerEvent('change', {
          value: emitValue,
          path: path?.nodes ?? [],
        })
        this.closePanel()
        this.buildViewState()
      },
      /** 多选标签 ✕ 移除（按标签反查路径集合） */
      onTagRemove(
        this: LhCascaderInstance,
        event: { currentTarget?: { dataset?: { index?: number | string } } },
      ) {
        const props = normalizePropsKeys(this.properties) as unknown as LhCascaderProps
        if (props.disabled || props.readonly) return
        const raw = event.currentTarget?.dataset?.index
        const index = typeof raw === 'number' ? raw : Number(raw)
        const paths = (this.data.multiSelectedPaths ?? []) as Array<Array<string | number>>
        if (!Number.isInteger(index) || !paths[index]) return
        const next = paths.filter((_, i) => i !== index)
        const emitValue = multiPathsToValues(next)
        this.setData({ multiSelectedPaths: next })
        this.triggerEvent('update:model-value', { value: emitValue })
        this.triggerEvent('change', { value: emitValue, path: [] })
        this.buildViewState()
      },
      onClearTap(this: LhCascaderInstance) {
        this.setData({ multiSelectedPaths: [] })
        this.triggerEvent('update:model-value', { value: [] })
        this.triggerEvent('change', { value: [], path: [] })
        this.buildViewState()
      },
    },
  }
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhCascaderOptions())
}
