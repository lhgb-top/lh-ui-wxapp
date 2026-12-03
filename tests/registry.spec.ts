/**
 * registry + 契约反向扫描测试
 *
 * 【家族对齐】机制对齐 uniapp 仓的 registry.spec：src/index.ts 的清单与
 * src/components 真实目录、各组件 createLh<Name>Options 工厂导出三者必须一致，
 * 且 properties 默认值与 logic 层 LH_*_DEFAULTS 常量一致（防跨端漂移，
 * 对齐总纲 R-n2 精神）。
 *
 * 【BEM 守卫（2026-11-04 增）】组件 wxml 中书写的静态 lh-* 类名必须在对应
 * 净化产物 wxss（或 theme/iconfont 全局产物）中存在——share styles 是样式
 * 唯一真源（红线 2），模板里写产物没有的类即为 BEM 漂移（曾出现 switch 的
 * __track/__thumb、dialog 的 __mask、checkbox/radio 的 __mark 等漂移，
 * 组件实际渲染无样式；单测直传逻辑函数掩盖了该问题）。动态 class（mustache
 * 拼接）由 logic 层 getClassNames 真源产出，不在本守卫范围。
 */
import fs from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import {
  LH_WXAPP_COMPONENTS,
  LH_WXAPP_HOSTS,
  LH_WXAPP_VERSION,
  createLhAsideOptions,
  createLhAvatarOptions,
  createLhBadgeOptions,
  createLhButtonOptions,
  createLhCardOptions,
  createLhCarouselOptions,
  createLhListOptions,
  createLhSearchOptions,
  createLhPullRefreshOptions,
  createLhCheckboxGroupOptions,
  createLhCheckboxOptions,
  createLhColOptions,
  createLhConfigProviderOptions,
  createLhCountdownOptions,
  createLhDialogOptions,
  createLhDividerOptions,
  createLhEmptyOptions,
  createLhFooterOptions,
  createLhHeaderOptions,
  createLhIconOptions,
  createLhImageOptions,
  createLhIndexBarOptions,
  createLhIndexBarGroupOptions,
  createLhIndexBarItemOptions,
  createLhWatermarkOptions,
  createLhEllipsisOptions,
  createLhHighlightOptions,
  createLhInputOptions,
  createLhLayoutOptions,
  createLhLoadingHostOptions,
  createLhMainOptions,
  createLhMessageHostOptions,
  createLhMenuItemGroupOptions,
  createLhNotificationHostOptions,
  createLhRadioGroupOptions,
  createLhRadioOptions,
  createLhRowOptions,
  createLhSpaceOptions,
  createLhSwitchOptions,
  createLhTagOptions,
  createLhStatisticOptions,
  createLhTimelineOptions,
  createLhTimelineItemOptions,
  createLhDescriptionsOptions,
  createLhSkeletonOptions,
  createLhSkeletonItemOptions,
  createLhAlertOptions,
  createLhProgressOptions,
  createLhSpinnerOptions,
  createLhRootPortalOptions,
  createLhBreadcrumbOptions,
  createLhBreadcrumbItemOptions,
  createLhPaginationOptions,
  createLhStepsOptions,
  createLhStepOptions,
  createLhTabsOptions,
  createLhTabPaneOptions,
  createLhMenuOptions,
  createLhMenuItemOptions,
  createLhSubMenuOptions,
  createLhAffixOptions,
  createLhAnchorOptions,
  createLhBackTopOptions,
  createLhDropdownOptions,
  createLhDropdownItemOptions,
  createLhDrawerOptions,
  createLhPopconfirmOptions,
  createLhPopoverOptions,
  createLhTooltipOptions,
  createLhFormOptions,
  createLhFormItemOptions,
  createLhInputNumberOptions,
  createLhRateOptions,
  createLhSegmentedOptions,
  createLhSliderOptions,
  createLhSelectOptions,
  createLhCascaderOptions,
  createLhDatePickerOptions,
  createLhTimePickerOptions,
  createLhUploadOptions,
  createLhTransferOptions,
  createLhTreeOptions,
  createLhTreeSelectOptions,
  createLhTableOptions,
  createLhVirtualListOptions,
  createLhCalendarOptions,
  createLhLinkOptions,
  createLhTextOptions,
  createLhResultOptions,
  createLhCollapseOptions,
  createLhCollapseItemOptions,
  createLhInputTagOptions,
  createLhAutocompleteOptions,
  createLhMentionsOptions,
  createLhColorPickerOptions,
  createLhChartOptions,
  createLhCircleProgressOptions,
  createLhImagePreviewOptions,
  createLhQrcodeOptions,
  createLhSignatureOptions,
  createLhFloatingPanelOptions,
  createLhNavbarOptions,
  createLhTabbarOptions,
  createLhActionSheetOptions,
  createLhNoticeBarOptions,
  createLhBarcodeOptions,
} from '../src/index'

// 不用 import.meta.url：vitest 跑在仓根，process.cwd() 即仓库根
const root = process.cwd()

/** 挂载点组件在 src/{message,loading,notification}，其余组件在 src/components/<name> */
const componentRoot = (name: string) =>
  name === 'lh-message-host'
    ? 'src/message'
    : name === 'lh-loading-host'
      ? 'src/loading'
      : name === 'lh-notification-host'
        ? 'src/notification'
        : `src/components/${name}`

const FACTORIES: Record<string, () => { properties?: Record<string, unknown> }> = {
  'lh-button': createLhButtonOptions,
  'lh-icon': createLhIconOptions,
  'lh-input': createLhInputOptions,
  'lh-tag': createLhTagOptions,
  'lh-checkbox': createLhCheckboxOptions,
  'lh-checkbox-group': createLhCheckboxGroupOptions,
  'lh-radio': createLhRadioOptions,
  'lh-radio-group': createLhRadioGroupOptions,
  'lh-switch': createLhSwitchOptions,
  'lh-dialog': createLhDialogOptions,
  'lh-config-provider': createLhConfigProviderOptions,
  'lh-divider': createLhDividerOptions,
  'lh-space': createLhSpaceOptions,
  'lh-row': createLhRowOptions,
  'lh-col': createLhColOptions,
  'lh-layout': createLhLayoutOptions,
  'lh-header': createLhHeaderOptions,
  'lh-aside': createLhAsideOptions,
  'lh-main': createLhMainOptions,
  'lh-footer': createLhFooterOptions,
  'lh-avatar': createLhAvatarOptions,
  'lh-badge': createLhBadgeOptions,
  'lh-card': createLhCardOptions,
  'lh-carousel': createLhCarouselOptions,
  'lh-list': createLhListOptions,
  'lh-search': createLhSearchOptions,
  'lh-pull-refresh': createLhPullRefreshOptions,
  'lh-index-bar': createLhIndexBarOptions,
  'lh-index-bar-group': createLhIndexBarGroupOptions,
  'lh-index-bar-item': createLhIndexBarItemOptions,
  'lh-watermark': createLhWatermarkOptions,
  'lh-ellipsis': createLhEllipsisOptions,
  'lh-highlight': createLhHighlightOptions,
  'lh-countdown': createLhCountdownOptions,
  'lh-empty': createLhEmptyOptions,
  'lh-image': createLhImageOptions,
  'lh-statistic': createLhStatisticOptions,
  'lh-timeline': createLhTimelineOptions,
  'lh-timeline-item': createLhTimelineItemOptions,
  'lh-descriptions': createLhDescriptionsOptions,
  'lh-skeleton': createLhSkeletonOptions,
  'lh-skeleton-item': createLhSkeletonItemOptions,
  'lh-alert': createLhAlertOptions,
  'lh-progress': createLhProgressOptions,
  'lh-spinner': createLhSpinnerOptions,
  'lh-root-portal': createLhRootPortalOptions,
  'lh-breadcrumb': createLhBreadcrumbOptions,
  'lh-breadcrumb-item': createLhBreadcrumbItemOptions,
  'lh-pagination': createLhPaginationOptions,
  'lh-steps': createLhStepsOptions,
  'lh-step': createLhStepOptions,
  'lh-tabs': createLhTabsOptions,
  'lh-tab-pane': createLhTabPaneOptions,
  'lh-menu': createLhMenuOptions,
  'lh-menu-item': createLhMenuItemOptions,
  'lh-menu-item-group': createLhMenuItemGroupOptions,
  'lh-sub-menu': createLhSubMenuOptions,
  'lh-affix': createLhAffixOptions,
  'lh-anchor': createLhAnchorOptions,
  'lh-backtop': createLhBackTopOptions,
  'lh-dropdown': createLhDropdownOptions,
  'lh-dropdown-item': createLhDropdownItemOptions,
  'lh-drawer': createLhDrawerOptions,
  'lh-popconfirm': createLhPopconfirmOptions,
  'lh-popover': createLhPopoverOptions,
  'lh-tooltip': createLhTooltipOptions,
  'lh-form': createLhFormOptions,
  'lh-form-item': createLhFormItemOptions,
  'lh-input-number': createLhInputNumberOptions,
  'lh-rate': createLhRateOptions,
  'lh-segmented': createLhSegmentedOptions,
  'lh-slider': createLhSliderOptions,
  'lh-select': createLhSelectOptions,
  'lh-cascader': createLhCascaderOptions,
  'lh-date-picker': createLhDatePickerOptions,
  'lh-time-picker': createLhTimePickerOptions,
  'lh-upload': createLhUploadOptions,
  'lh-transfer': createLhTransferOptions,
  'lh-tree': createLhTreeOptions,
  'lh-tree-select': createLhTreeSelectOptions,
  'lh-table': createLhTableOptions,
  'lh-virtual-list': createLhVirtualListOptions,
  'lh-calendar': createLhCalendarOptions,
  'lh-link': createLhLinkOptions,
  'lh-text': createLhTextOptions,
  'lh-result': createLhResultOptions,
  'lh-collapse': createLhCollapseOptions,
  'lh-collapse-item': createLhCollapseItemOptions,
  'lh-input-tag': createLhInputTagOptions,
  'lh-autocomplete': createLhAutocompleteOptions,
  'lh-mentions': createLhMentionsOptions,
  'lh-color-picker': createLhColorPickerOptions,
  'lh-chart': createLhChartOptions,
  'lh-circle-progress': createLhCircleProgressOptions,
  'lh-image-preview': createLhImagePreviewOptions,
  'lh-qrcode': createLhQrcodeOptions,
  'lh-signature': createLhSignatureOptions,
  'lh-floating-panel': createLhFloatingPanelOptions,
  'lh-navbar': createLhNavbarOptions,
  'lh-tabbar': createLhTabbarOptions,
  'lh-action-sheet': createLhActionSheetOptions,
  'lh-notice-bar': createLhNoticeBarOptions,
  'lh-barcode': createLhBarcodeOptions,
  'lh-message-host': createLhMessageHostOptions,
  'lh-loading-host': createLhLoadingHostOptions,
  'lh-notification-host': createLhNotificationHostOptions,
}

describe('registry 反向扫描', () => {
  it('src/components 目录与 LH_WXAPP_COMPONENTS 一致', () => {
    const dir = path.join(root, 'src/components')
    const onDisk = fs
      .readdirSync(dir)
      .filter((name) => fs.statSync(path.join(dir, name)).isDirectory() && name.startsWith('lh-'))
      .sort()
    expect(onDisk).toEqual([...LH_WXAPP_COMPONENTS].sort())
  })

  it('每个注册组件都有四件套（ts/json/wxml）与工厂函数', () => {
    for (const name of [...LH_WXAPP_COMPONENTS, ...LH_WXAPP_HOSTS]) {
      const dir = path.join(root, componentRoot(name))
      const tsFile = path.join(dir, `${name}.ts`)
      expect(fs.existsSync(tsFile), `${tsFile} 缺失`).toBe(true)
      expect(fs.existsSync(path.join(dir, `${name}.json`)), `${name}.json 缺失`).toBe(true)
      expect(fs.existsSync(path.join(dir, `${name}.wxml`)), `${name}.wxml 缺失`).toBe(true)
      expect(FACTORIES[name], `${name} 未导出 createLh*Options 工厂`).toBeDefined()
    }
  })

  it('组件 json 声明符合四件套约定（component + shared + addGlobalClass）', () => {
    for (const name of [...LH_WXAPP_COMPONENTS, ...LH_WXAPP_HOSTS]) {
      const dir = path.join(root, componentRoot(name))
      const json = JSON.parse(fs.readFileSync(path.join(dir, `${name}.json`), 'utf-8'))
      expect(json.component, `${name} json 缺 component`).toBe(true)
      expect(json.styleIsolation, `${name} json styleIsolation 应为 shared`).toBe('shared')
      expect(json.addGlobalClass, `${name} json 缺 addGlobalClass`).toBe(true)
    }
  })
})

describe('properties 默认值与 logic 层常量一致（防漂移）', () => {
  it('lh-button 默认 type=default / loading=false / disabled=false', () => {
    const props = createLhButtonOptions().properties as Record<string, { value?: unknown }>
    expect(props.type?.value).toBe('default')
    expect(props.loading?.value).toBe(false)
    expect(props.disabled?.value).toBe(false)
  })

  it('lh-switch 默认 checked=false', () => {
    const props = createLhSwitchOptions().properties as Record<string, { value?: unknown }>
    expect(props.checked?.value).toBe(false)
  })

  it('lh-input 默认 value 空串 / label-position=float', () => {
    const props = createLhInputOptions().properties as Record<string, { value?: unknown }>
    expect(props.value?.value).toBe('')
    expect(props['label-position']?.value).toBe('float')
  })

  it('lh-dialog 默认 lockScroll / closeOnClickModal', () => {
    const props = createLhDialogOptions().properties as Record<string, { value?: unknown }>
    expect(props['lock-scroll']?.value).toBe(true)
    expect(props['close-on-click-modal']?.value).toBe(true)
  })

  it('M-w5 布局与基础组件默认值与 logic 层常量一致', () => {
    const read = (factory: () => { properties?: Record<string, unknown> }) =>
      factory().properties as Record<string, { value?: unknown }>
    expect(read(createLhDividerOptions).direction?.value).toBe('horizontal')
    expect(read(createLhSpaceOptions).size?.value).toBe('medium')
    expect(read(createLhRowOptions).justify?.value).toBe('start')
    expect(read(createLhColOptions).span?.value).toBe(24)
    expect(read(createLhLayoutOptions).direction?.value).toBe('horizontal')
    expect(read(createLhAvatarOptions).shape?.value).toBe('circle')
    expect(read(createLhBadgeOptions).type?.value).toBe('danger')
    expect(read(createLhCardOptions).shadow?.value).toBe('always')
    expect(read(createLhImageOptions).fit?.value).toBe('cover')
  })

  it('M-w6 数据展示组件默认值与 logic 层常量一致', () => {
    const read = (factory: () => { properties?: Record<string, unknown> }) =>
      factory().properties as Record<string, { value?: unknown }>
    expect(read(createLhStatisticOptions).separator?.value).toBe(',')
    expect(read(createLhStatisticOptions).precision?.value).toBe(0)
    expect(read(createLhTimelineOptions).mode?.value).toBe('left')
    expect(read(createLhDescriptionsOptions).column?.value).toBe(3)
    expect(read(createLhDescriptionsOptions).border?.value).toBe(false)
    expect(read(createLhSkeletonOptions).loading?.value).toBe(true)
    expect(read(createLhSkeletonOptions).rows?.value).toBe(3)
    expect(read(createLhSkeletonItemOptions).variant?.value).toBe('text')
    expect(read(createLhAlertOptions).type?.value).toBe('info')
    expect(read(createLhAlertOptions).closable?.value).toBe(false)
    expect(read(createLhProgressOptions).percentage?.value).toBe(0)
    expect(read(createLhProgressOptions)['stroke-width']?.value).toBe(6)
    expect(read(createLhSpinnerOptions).size?.value).toBe('medium')
  })

  it('M-w7 导航组件默认值与 logic 层常量一致', () => {
    const read = (factory: () => { properties?: Record<string, unknown> }) =>
      factory().properties as Record<string, { value?: unknown }>
    expect(read(createLhBreadcrumbOptions).separator?.value).toBe('/')
    expect(read(createLhBreadcrumbOptions)['max-items']?.value).toBe(0)
    expect(read(createLhBreadcrumbItemOptions).to?.value).toBe('')
    expect(read(createLhPaginationOptions)['page-size']?.value).toBe(10)
    expect(read(createLhPaginationOptions)['page-sizes']?.value).toEqual([10, 20, 30, 40])
    expect(read(createLhStepsOptions).current?.value).toBe(0)
    expect(read(createLhStepsOptions).direction?.value).toBe('horizontal')
    expect(read(createLhTabsOptions).type?.value).toBe('line')
    expect(read(createLhTabsOptions)['tab-position']?.value).toBe('top')
    expect(read(createLhMenuOptions).mode?.value).toBe('vertical')
    expect(read(createLhSubMenuOptions).title?.value).toBe('')
    expect(read(createLhAffixOptions)['offset-top']?.value).toBe(0)
    expect(read(createLhAffixOptions)['offset-bottom']?.value).toBe(0)
    expect(read(createLhAnchorOptions).direction?.value).toBe('vertical')
    expect(read(createLhBackTopOptions)['visibility-height']?.value).toBe(200)
    expect(read(createLhBackTopOptions).right?.value).toBe(40)
    expect(read(createLhDropdownOptions).trigger?.value).toBe('click')
    expect(read(createLhDropdownOptions).placement?.value).toBe('bottom-start')
    expect(read(createLhRootPortalOptions)['z-index']?.value).toBe(0)
  })

  it('M-w9 表单组件默认值与 logic 层常量一致', () => {
    const read = (factory: () => { properties?: Record<string, unknown> }) =>
      factory().properties as Record<string, { value?: unknown }>
    expect(read(createLhInputNumberOptions).min?.value).toBe(-Infinity)
    expect(read(createLhInputNumberOptions).max?.value).toBe(Infinity)
    expect(read(createLhInputNumberOptions).step?.value).toBe(1)
    expect(read(createLhRateOptions).max?.value).toBe(5)
    expect(read(createLhRateOptions)['allow-half']?.value).toBe(false)
    expect(read(createLhSliderOptions).min?.value).toBe(0)
    expect(read(createLhSliderOptions).max?.value).toBe(100)
    expect(read(createLhSelectOptions).placeholder?.value).toBe('')
    expect(read(createLhSelectOptions).filterable?.value).toBe(false)
    expect(read(createLhCascaderOptions).separator?.value).toBe('/')
    expect(read(createLhCascaderOptions)['show-all-levels']?.value).toBe(true)
    expect(read(createLhCascaderOptions)['emit-path']?.value).toBe(true)
    expect(read(createLhCascaderOptions)['check-strictly']?.value).toBe(false)
    expect(read(createLhDatePickerOptions).mode?.value).toBe('date')
    expect(read(createLhDatePickerOptions).format?.value).toBe('yyyy-MM-dd')
    expect(read(createLhDatePickerOptions)['range-separator']?.value).toBe('至')
    expect(read(createLhTimePickerOptions).format?.value).toBe('HH:mm:ss')
    expect(read(createLhTimePickerOptions).start?.value).toBe(0)
    expect(read(createLhTimePickerOptions).end?.value).toBe(24)
    expect(read(createLhTimePickerOptions)['step-hour']?.value).toBe(1)
    expect(read(createLhUploadOptions)['max-size']?.value).toBe(5 * 1024 * 1024)
    expect(read(createLhUploadOptions)['max-count']?.value).toBe(0)
    expect(read(createLhUploadOptions).name?.value).toBe('file')
    expect(read(createLhTransferOptions).disabled?.value).toBe(false)
    expect(read(createLhTreeOptions)['show-checkbox']?.value).toBe(false)
    expect(read(createLhTreeOptions)['check-strictly']?.value).toBe(false)
    expect(read(createLhTreeOptions).virtual?.value).toBe(false)
    expect(read(createLhTreeOptions)['virtual-height']?.value).toBe(300)
    expect(read(createLhTreeSelectOptions).multiple?.value).toBe(false)
    expect(read(createLhTreeSelectOptions).placeholder?.value).toBe('')
  })

  it('M-w10 高难组件默认值与 logic 层常量一致', () => {
    const read = (factory: () => { properties?: Record<string, unknown> }) =>
      factory().properties as Record<string, { value?: unknown }>
    expect(read(createLhTableOptions)['row-height']?.value).toBe(48)
    expect(read(createLhTableOptions)['row-key']?.value).toBe('id')
    expect(read(createLhTableOptions).size?.value).toBe('default')
    expect(read(createLhTableOptions)['default-sort-prop']?.value).toBe('')
    expect(read(createLhTableOptions)['default-filtered-values']?.value).toEqual({})
    expect(read(createLhVirtualListOptions)['item-size']?.value).toBe(40)
    expect(read(createLhVirtualListOptions).overscan?.value).toBe(2)
    expect(read(createLhVirtualListOptions).height?.value).toBe(300)
    expect(read(createLhCalendarOptions).selection?.value).toBe('single')
    expect(read(createLhCalendarOptions).mode?.value).toBe('panel')
    expect(read(createLhCalendarOptions).panels?.value).toBe(1)
    expect(read(createLhCalendarOptions)['close-on-select']?.value).toBe(true)
  })

  it('M-w11 对齐批组件默认值与 logic 层常量一致', () => {
    const read = (factory: () => { properties?: Record<string, unknown> }) =>
      factory().properties as Record<string, { value?: unknown }>
    expect(read(createLhLinkOptions).type?.value).toBe('default')
    expect(read(createLhLinkOptions).underline?.value).toBe('hover')
    expect(read(createLhLinkOptions).disabled?.value).toBe(false)
    expect(read(createLhTextOptions).level?.value).toBe('p')
    expect(read(createLhTextOptions).type?.value).toBe('default')
    expect(read(createLhTextOptions).ellipsis?.value).toBe(false)
    expect(read(createLhTextOptions)['copy-label']?.value).toBe('复制')
    expect(read(createLhResultOptions).status?.value).toBe('info')
    expect(read(createLhResultOptions)['icon-size']?.value).toBe(64)
    expect(read(createLhCollapseOptions).accordion?.value).toBe(false)
    expect(read(createLhCollapseOptions)['default-active-keys']?.value).toEqual([])
    expect(read(createLhCollapseItemOptions).title?.value).toBe('')
    expect(read(createLhCollapseItemOptions).disabled?.value).toBe(false)
    expect(read(createLhInputTagOptions).trigger?.value).toBe('enter')
    expect(read(createLhInputTagOptions).max?.value).toBe(0)
    expect(read(createLhInputTagOptions)['allow-duplicate']?.value).toBe(false)
    expect(read(createLhAutocompleteOptions)['open-on-focus']?.value).toBe(true)
    expect(read(createLhAutocompleteOptions)['case-sensitive']?.value).toBe(false)
    expect(read(createLhAutocompleteOptions).trim?.value).toBe(true)
    expect(read(createLhMentionsOptions).prefix?.value).toBe('@')
    expect(read(createLhMentionsOptions).multiline?.value).toBe(false)
    expect(read(createLhColorPickerOptions).format?.value).toBe('hex')
    expect(read(createLhColorPickerOptions)['show-alpha']?.value).toBe(false)
    expect(read(createLhColorPickerOptions).size?.value).toBe('medium')
    expect(read(createLhColorPickerOptions).clearable?.value).toBe(false)
  })

  it('M-w12 统计图组件默认值与 logic 层常量一致', () => {
    const read = (factory: () => { properties?: Record<string, unknown> }) =>
      factory().properties as Record<string, { value?: unknown }>
    expect(read(createLhChartOptions).type?.value).toBe('line')
    expect(read(createLhChartOptions).height?.value).toBe(320)
    expect(read(createLhChartOptions).animated?.value).toBe(true)
    expect(read(createLhChartOptions)['show-legend']?.value).toBe(true)
    expect(read(createLhChartOptions)['show-tooltip']?.value).toBe(true)
    expect(read(createLhChartOptions).smooth?.value).toBe(false)
    expect(read(createLhChartOptions).stack?.value).toBe(false)
    expect(read(createLhChartOptions)['inner-radius']?.value).toBe(0)
    expect(read(createLhChartOptions)['empty-text']?.value).toBe('')
  })

  it('新组件族批次 2 circle-progress 默认值与 logic 层常量一致', () => {
    const read = (factory: () => { properties?: Record<string, unknown> }) =>
      factory().properties as Record<string, { value?: unknown }>
    expect(read(createLhCircleProgressOptions)['model-value']?.value).toBe(0)
    expect(read(createLhCircleProgressOptions).size?.value).toBe(120)
    expect(read(createLhCircleProgressOptions)['stroke-width']?.value).toBe(6)
    expect(read(createLhCircleProgressOptions).color?.value).toBe('')
    expect(read(createLhCircleProgressOptions)['track-color']?.value).toBe('')
    expect(read(createLhCircleProgressOptions).clockwise?.value).toBe(true)
    expect(read(createLhCircleProgressOptions)['start-angle']?.value).toBe(0)
    expect(read(createLhCircleProgressOptions)['show-text']?.value).toBe(true)
    expect(read(createLhCircleProgressOptions).format?.value).toBe(null)
    expect(read(createLhCircleProgressOptions).linecap?.value).toBe('round')
    expect(read(createLhCircleProgressOptions).label?.value).toBe('')
  })

  it('新组件族批次 2 image-preview 默认值与 logic 层常量一致（原生 API 薄壳）', () => {
    const read = (factory: () => { properties?: Record<string, unknown> }) =>
      factory().properties as Record<string, { value?: unknown }>
    expect(read(createLhImagePreviewOptions).images?.value).toEqual([])
    expect(read(createLhImagePreviewOptions)['model-value']?.value).toBe(-1)
    expect(read(createLhImagePreviewOptions).loop?.value).toBe(true)
    expect(read(createLhImagePreviewOptions)['show-index']?.value).toBe(true)
    expect(read(createLhImagePreviewOptions)['swipe-duration']?.value).toBe(300)
    expect(read(createLhImagePreviewOptions)['close-on-press-overlay']?.value).toBe(true)
    expect(read(createLhImagePreviewOptions)['show-close']?.value).toBe(true)
    expect(read(createLhImagePreviewOptions)['min-zoom']?.value).toBe(1)
    expect(read(createLhImagePreviewOptions)['max-zoom']?.value).toBe(3)
  })

  it('新组件族批次 2 qrcode 默认值与 logic 层常量一致（canvas 2d 形态）', () => {
    const read = (factory: () => { properties?: Record<string, unknown> }) =>
      factory().properties as Record<string, { value?: unknown }>
    expect(read(createLhQrcodeOptions).value?.value).toBe('')
    expect(read(createLhQrcodeOptions).level?.value).toBe('M')
    expect(read(createLhQrcodeOptions).version?.value).toBe(0)
    expect(read(createLhQrcodeOptions).margin?.value).toBe(4)
    expect(read(createLhQrcodeOptions).color?.value).toBe('')
    expect(read(createLhQrcodeOptions)['bg-color']?.value).toBe('')
    expect(read(createLhQrcodeOptions).size?.value).toBe(120)
    expect(read(createLhQrcodeOptions).label?.value).toBe('')
  })

  it('新组件族批次 3 signature 默认值与 logic 层常量一致（canvas 2d 触控笔迹）', () => {
    const read = (factory: () => { properties?: Record<string, unknown> }) =>
      factory().properties as Record<string, { value?: unknown }>
    expect(read(createLhSignatureOptions)['pen-color']?.value).toBe('')
    expect(read(createLhSignatureOptions)['line-width']?.value).toBe(3)
    expect(read(createLhSignatureOptions)['background-color']?.value).toBe('')
    expect(read(createLhSignatureOptions).disabled?.value).toBe(false)
    expect(read(createLhSignatureOptions).guideline?.value).toBe(false)
    expect(read(createLhSignatureOptions).height?.value).toBe(200)
    expect(read(createLhSignatureOptions).eraser?.value).toBe(false)
  })

  it('新组件族批次 3 floating-panel 默认值与 logic 层常量一致（fixed 吸附面板）', () => {
    const read = (factory: () => { properties?: Record<string, unknown> }) =>
      factory().properties as Record<string, { value?: unknown }>
    expect(read(createLhFloatingPanelOptions).anchors?.value).toEqual([])
    expect(read(createLhFloatingPanelOptions)['model-value']?.value).toBe(0)
    expect(read(createLhFloatingPanelOptions)['content-draggable']?.value).toBe(true)
    expect(read(createLhFloatingPanelOptions)['safe-area-inset-bottom']?.value).toBe(true)
    expect(read(createLhFloatingPanelOptions).disabled?.value).toBe(false)
  })

  it('新组件族批次 4 navbar 默认值与 logic 层常量一致（顶部导航栏）', () => {
    const read = (factory: () => { properties?: Record<string, unknown> }) =>
      factory().properties as Record<string, { value?: unknown }>
    expect(read(createLhNavbarOptions).title?.value).toBe('')
    expect(read(createLhNavbarOptions)['left-text']?.value).toBe('')
    expect(read(createLhNavbarOptions)['left-icon']?.value).toBe('')
    expect(read(createLhNavbarOptions)['right-text']?.value).toBe('')
    expect(read(createLhNavbarOptions)['right-icon']?.value).toBe('')
    expect(read(createLhNavbarOptions).bordered?.value).toBe(true)
    expect(read(createLhNavbarOptions).fixed?.value).toBe(false)
    expect(read(createLhNavbarOptions).placeholder?.value).toBe(null)
  })

  it('新组件族批次 4 tabbar 默认值与 logic 层常量一致（底部标签栏）', () => {
    const read = (factory: () => { properties?: Record<string, unknown> }) =>
      factory().properties as Record<string, { value?: unknown }>
    expect(read(createLhTabbarOptions)['model-value']?.value).toBe(0)
    expect(read(createLhTabbarOptions).items?.value).toEqual([])
    expect(read(createLhTabbarOptions).fixed?.value).toBe(true)
    expect(read(createLhTabbarOptions).placeholder?.value).toBe(true)
    expect(read(createLhTabbarOptions)['safe-area-inset-bottom']?.value).toBe(true)
  })

  it('新组件族批次 4 action-sheet 默认值与 logic 层常量一致（动作面板）', () => {
    const read = (factory: () => { properties?: Record<string, unknown> }) =>
      factory().properties as Record<string, { value?: unknown }>
    expect(read(createLhActionSheetOptions)['model-value']?.value).toBe(false)
    expect(read(createLhActionSheetOptions).items?.value).toEqual([])
    expect(read(createLhActionSheetOptions).title?.value).toBe('')
    expect(read(createLhActionSheetOptions)['cancel-text']?.value).toBe(null)
    expect(read(createLhActionSheetOptions)['close-on-click-mask']?.value).toBe(true)
    expect(read(createLhActionSheetOptions)['safe-area-inset-bottom']?.value).toBe(true)
  })

  it('新组件族批次 4 notice-bar 默认值与 logic 层常量一致（公告栏）', () => {
    const read = (factory: () => { properties?: Record<string, unknown> }) =>
      factory().properties as Record<string, { value?: unknown }>
    expect(read(createLhNoticeBarOptions).text?.value).toBe('')
    expect(read(createLhNoticeBarOptions).mode?.value).toBe('roll')
    expect(read(createLhNoticeBarOptions).speed?.value).toBe(60)
    expect(read(createLhNoticeBarOptions).delay?.value).toBe(1000)
    expect(read(createLhNoticeBarOptions).closeable?.value).toBe(false)
    expect(read(createLhNoticeBarOptions)['left-icon']?.value).toBe('')
  })

  it('新组件族批次 4 barcode 默认值与 logic 层常量一致（canvas 2d 形态）', () => {
    const read = (factory: () => { properties?: Record<string, unknown> }) =>
      factory().properties as Record<string, { value?: unknown }>
    expect(read(createLhBarcodeOptions).value?.value).toBe('')
    expect(read(createLhBarcodeOptions).type?.value).toBe('CODE128')
    expect(read(createLhBarcodeOptions).height?.value).toBe(64)
    expect(read(createLhBarcodeOptions).margin?.value).toBe(10)
    expect(read(createLhBarcodeOptions).color?.value).toBe('')
    expect(read(createLhBarcodeOptions)['bg-color']?.value).toBe('')
    expect(read(createLhBarcodeOptions)['show-text']?.value).toBe(false)
  })

  it('virtualHost 布局家族声明一致（row/col/space/layout 家族）', () => {
    const VIRTUAL_HOST_JSONS = [
      'src/components/lh-space/lh-space.json',
      'src/components/lh-row/lh-row.json',
      'src/components/lh-col/lh-col.json',
      'src/components/lh-layout/lh-layout.json',
      'src/components/lh-header/lh-header.json',
      'src/components/lh-aside/lh-aside.json',
      'src/components/lh-main/lh-main.json',
      'src/components/lh-footer/lh-footer.json',
    ]
    for (const rel of VIRTUAL_HOST_JSONS) {
      // 仓根边界校验：清单为仓内字面量，防御性确认解析结果不越出 root
      const file = path.resolve(root, rel)
      if (!file.startsWith(root + path.sep)) throw new Error(`路径越界：${rel}`)
      const json = JSON.parse(fs.readFileSync(file, 'utf-8'))
      expect(json.virtualHost, `${rel} 应声明 virtualHost（flex/grid 子项语义）`).toBe(true)
    }
  })
})

describe('防漂移守卫（2026-11-04 增）', () => {
  it('LH_WXAPP_VERSION 与 package.json version 一致', () => {
    const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf-8'))
    expect(LH_WXAPP_VERSION).toBe(pkg.version)
  })

  it('组件 wxml 静态 lh-* 类名在净化产物 wxss 中存在（BEM 漂移守卫）', () => {
    // 全局类源：theme 令牌（page 级）+ iconfont 字形类（addGlobalClass 下页面级生效）
    const THEME_WXSS = 'src/theme/index.wxss'
    const ICONFONT_WXSS = 'src/icon/iconfont.wxss'
    const globalCss = [THEME_WXSS, ICONFONT_WXSS]
      .map((rel) => {
        const file = path.resolve(root, rel)
        if (!file.startsWith(root + path.sep)) throw new Error(`路径越界：${rel}`)
        return fs.readFileSync(file, 'utf-8')
      })
      .join('\n')

    let collected = 0
    for (const name of [...LH_WXAPP_COMPONENTS, ...LH_WXAPP_HOSTS]) {
      const dir = path.join(root, componentRoot(name))
      const wxml = fs.readFileSync(path.join(dir, `${name}.wxml`), 'utf-8')
      const wxssPath = path.join(dir, `${name}.wxss`)
      const componentCss = fs.existsSync(wxssPath) ? fs.readFileSync(wxssPath, 'utf-8') : ''

      // 提取无 mustache 的静态 class 字符串（动态 class 由 logic 层真源产出，不在守卫范围）
      for (const match of wxml.matchAll(/class="([^"]*)"/g)) {
        const attr = match[1] as string
        if (attr.includes('{{')) continue
        for (const cls of attr.split(/\s+/).filter(Boolean)) {
          if (!cls.startsWith('lh-')) continue
          collected += 1
          const exists = componentCss.includes(`.${cls}`) || globalCss.includes(`.${cls}`)
          expect(exists, `${name}.wxml: 静态类名 "${cls}" 在产物 wxss 中不存在（BEM 漂移，share styles 是唯一真源）`).toBe(true)
        }
      }
    }
    expect(collected, '守卫应至少采集到 1 个静态类名，否则守卫本身失效').toBeGreaterThan(0)
  })
})
