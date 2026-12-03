/**
 * @lh-ui/wxapp —— 微信小程序原生 UI 组件库总入口
 *
 * 【契约】组件清单为 registry 测试反向扫描的断言源（新增组件必须同步此处 +
 * demo + 契约测试 + docs，缺一即不合规，见 AGENTS.md 红线 7）。
 * 运行时引用 share 的 cjs lib 产物（开发者工具「构建 npm」消费）。
 */

/** 组件目录清单（src/components 下的真实组件，registry 测试反向扫描断言） */
export const LH_WXAPP_COMPONENTS = [
  'lh-button',
  'lh-icon',
  'lh-input',
  'lh-tag',
  'lh-checkbox',
  'lh-checkbox-group',
  'lh-radio',
  'lh-radio-group',
  'lh-switch',
  'lh-dialog',
  'lh-config-provider',
  // M-w5 布局与基础
  'lh-divider',
  'lh-space',
  'lh-row',
  'lh-col',
  'lh-layout',
  'lh-header',
  'lh-aside',
  'lh-main',
  'lh-footer',
  'lh-avatar',
  'lh-badge',
  'lh-card',
  // 新组件族批次 1（swiper 封装：页内容插槽直写 swiper-item，count 供自绘 dots）
  'lh-carousel',
  'lh-countdown',
  // 新组件族批次 1（scroll-view 载体：bindscrolltolower 触底，状态机在 share core/list）
  'lh-list',
  'lh-search',
  'lh-pull-refresh',
  'lh-index-bar',
  'lh-index-bar-group',
  'lh-index-bar-item',
  'lh-watermark',
  'lh-ellipsis',
  // 新组件族批次 2（关键词高亮：分段序列由 logic 层预算，命中段 __mark 标记）
  'lh-highlight',
  'lh-empty',
  'lh-image',
  // 新组件族批次 2（进度环：canvas 2d 绘制 + 绝对定位文案覆盖，纯受控无事件）
  'lh-circle-progress',
  // 新组件族批次 2（图片预览：wx.previewImage 原生 API 薄壳，触发器 slot + open/close 方法）
  'lh-image-preview',
  // 新组件族批次 2 末件（二维码：自研纯 JS 编码器（share core/qrcode，零第三方依赖）
  // → canvas 2d 绘制，空 value / 超容量 try/catch 降级空态，纯受控无事件）
  'lh-qrcode',
  // M-w6 数据展示
  'lh-statistic',
  'lh-timeline',
  'lh-timeline-item',
  'lh-descriptions',
  'lh-skeleton',
  'lh-skeleton-item',
  'lh-alert',
  'lh-progress',
  'lh-spinner',
  // M-w7 导航（含弹层承载基建）
  'lh-root-portal',
  'lh-breadcrumb',
  'lh-breadcrumb-item',
  'lh-pagination',
  'lh-steps',
  'lh-step',
  'lh-tabs',
  'lh-tab-pane',
  'lh-menu',
  'lh-menu-item',
  'lh-menu-item-group',
  'lh-sub-menu',
  'lh-affix',
  'lh-anchor',
  'lh-backtop',
  'lh-dropdown',
  'lh-dropdown-item',
  // M-w8 反馈与弹层
  'lh-drawer',
  'lh-popconfirm',
  'lh-popover',
  'lh-tooltip',
  // M-w9 表单
  'lh-form',
  'lh-form-item',
  'lh-input-number',
  'lh-rate',
  'lh-segmented',
  'lh-slider',
  'lh-select',
  'lh-cascader',
  'lh-date-picker',
  'lh-time-picker',
  'lh-upload',
  'lh-transfer',
  'lh-tree',
  'lh-tree-select',
  // M-w10 高难批
  'lh-table',
  'lh-virtual-list',
  'lh-calendar',
  // M-w11 对齐批（share 后期新组件）
  'lh-link',
  'lh-text',
  'lh-result',
  'lh-collapse',
  'lh-collapse-item',
  'lh-input-tag',
  'lh-autocomplete',
  'lh-mentions',
  'lh-color-picker',
  // M-w12 统计图（share core/chart 纯函数 + canvas 2d 渲染）
  'lh-chart',
  // 新组件族批次 3（签名：canvas 2d 触控笔迹，share core/signature 纯函数驱动增量绘制 / 快照撤销）
  'lh-signature',
  // 新组件族批次 3（悬浮面板：fixed 底部吸附，touch 拖拽跟手 + 松手吸附最近锚点档位）
  'lh-floating-panel',
  // 新组件族批次 4（应用级导航：navbar 顶部导航栏 / tabbar 底部标签栏，
  // fixed + placeholder 占位防塌陷，triggerEvent 抛 left-click / right-click / select）
  'lh-navbar',
  'lh-tabbar',
  // 新组件族批次 4（动作面板：items 分组 + 禁用 + 危险色，遮罩走 overlay 体系同 dialog 口径）
  'lh-action-sheet',
  // 新组件族批次 4（公告栏：跑马灯 MP 端 setData 驱动，几何用 share core 纯函数）
  'lh-notice-bar',
  // 新组件族批次 4（条形码：CODE128 / EAN-13 编码器（share core/barcode，
  // 零第三方依赖）→ canvas 2d 绘制，空 value / 编码失败 try/catch 降级空态）
  'lh-barcode',
] as const

/** 挂载点组件清单（命令式服务的宿主组件） */
export const LH_WXAPP_HOSTS = [
  'lh-message-host',
  'lh-loading-host',
  'lh-notification-host',
] as const

/** 包元信息（发版时与 package.json version 同步，registry 测试反向断言防漂移） */
export const LH_WXAPP_VERSION = '0.1.0'

// 组件逻辑层纯函数工厂（单测与 TS 使用方消费；组件注册请走 usingComponents）
export { createLhButtonOptions } from './components/lh-button/lh-button'
export { createLhIconOptions } from './components/lh-icon/lh-icon'
export { createLhInputOptions } from './components/lh-input/lh-input'
export { createLhTagOptions } from './components/lh-tag/lh-tag'
export { createLhCheckboxOptions } from './components/lh-checkbox/lh-checkbox'
export { createLhCheckboxGroupOptions } from './components/lh-checkbox-group/lh-checkbox-group'
export { createLhRadioOptions } from './components/lh-radio/lh-radio'
export { createLhRadioGroupOptions } from './components/lh-radio-group/lh-radio-group'
export { createLhMenuItemGroupOptions } from './components/lh-menu-item-group/lh-menu-item-group'
export { createLhSwitchOptions } from './components/lh-switch/lh-switch'
export { createLhDialogOptions } from './components/lh-dialog/lh-dialog'
export { createLhConfigProviderOptions } from './components/lh-config-provider/lh-config-provider'
// M-w5 布局与基础
export { createLhDividerOptions } from './components/lh-divider/lh-divider'
export { createLhSpaceOptions } from './components/lh-space/lh-space'
export { createLhRowOptions } from './components/lh-row/lh-row'
export { createLhColOptions } from './components/lh-col/lh-col'
export { createLhLayoutOptions } from './components/lh-layout/lh-layout'
export { createLhHeaderOptions } from './components/lh-header/lh-header'
export { createLhAsideOptions } from './components/lh-aside/lh-aside'
export { createLhMainOptions } from './components/lh-main/lh-main'
export { createLhFooterOptions } from './components/lh-footer/lh-footer'
export { createLhAvatarOptions } from './components/lh-avatar/lh-avatar'
export { createLhBadgeOptions } from './components/lh-badge/lh-badge'
export { createLhCardOptions } from './components/lh-card/lh-card'
export { createLhCarouselOptions } from './components/lh-carousel/lh-carousel'
export { createLhCountdownOptions } from './components/lh-countdown/lh-countdown'
export { createLhListOptions } from './components/lh-list/lh-list'
export { createLhSearchOptions } from './components/lh-search/lh-search'
export { createLhPullRefreshOptions } from './components/lh-pull-refresh/lh-pull-refresh'
export { createLhIndexBarOptions } from './components/lh-index-bar/lh-index-bar'
export { createLhIndexBarGroupOptions } from './components/lh-index-bar-group/lh-index-bar-group'
export { createLhIndexBarItemOptions } from './components/lh-index-bar-item/lh-index-bar-item'
export { createLhWatermarkOptions } from './components/lh-watermark/lh-watermark'
export { createLhEllipsisOptions } from './components/lh-ellipsis/lh-ellipsis'
export { createLhHighlightOptions } from './components/lh-highlight/lh-highlight'
export { createLhEmptyOptions } from './components/lh-empty/lh-empty'
export { createLhImageOptions } from './components/lh-image/lh-image'
export { createLhCircleProgressOptions } from './components/lh-circle-progress/lh-circle-progress'
export { createLhImagePreviewOptions } from './components/lh-image-preview/lh-image-preview'
export { createLhQrcodeOptions } from './components/lh-qrcode/lh-qrcode'
// M-w6 数据展示
export { createLhStatisticOptions } from './components/lh-statistic/lh-statistic'
export { createLhTimelineOptions } from './components/lh-timeline/lh-timeline'
export { createLhTimelineItemOptions } from './components/lh-timeline-item/lh-timeline-item'
export { createLhDescriptionsOptions } from './components/lh-descriptions/lh-descriptions'
export { createLhSkeletonOptions } from './components/lh-skeleton/lh-skeleton'
export { createLhSkeletonItemOptions } from './components/lh-skeleton-item/lh-skeleton-item'
export { createLhAlertOptions } from './components/lh-alert/lh-alert'
export { createLhProgressOptions } from './components/lh-progress/lh-progress'
export { createLhSpinnerOptions } from './components/lh-spinner/lh-spinner'
// M-w7 导航（含弹层承载基建）
export { createLhRootPortalOptions } from './components/lh-root-portal/lh-root-portal'
export { createLhBreadcrumbOptions } from './components/lh-breadcrumb/lh-breadcrumb'
export { createLhBreadcrumbItemOptions } from './components/lh-breadcrumb-item/lh-breadcrumb-item'
export { createLhPaginationOptions } from './components/lh-pagination/lh-pagination'
export { createLhStepsOptions } from './components/lh-steps/lh-steps'
export { createLhStepOptions } from './components/lh-step/lh-step'
export { createLhTabsOptions } from './components/lh-tabs/lh-tabs'
export { createLhTabPaneOptions } from './components/lh-tab-pane/lh-tab-pane'
export { createLhMenuOptions } from './components/lh-menu/lh-menu'
export { createLhMenuItemOptions } from './components/lh-menu-item/lh-menu-item'
export { createLhSubMenuOptions } from './components/lh-sub-menu/lh-sub-menu'
export { createLhAffixOptions } from './components/lh-affix/lh-affix'
export { createLhAnchorOptions } from './components/lh-anchor/lh-anchor'
export { createLhBackTopOptions } from './components/lh-backtop/lh-backtop'
export { createLhDropdownOptions } from './components/lh-dropdown/lh-dropdown'
export { createLhDropdownItemOptions } from './components/lh-dropdown-item/lh-dropdown-item'
// M-w8 反馈与弹层
export { createLhDrawerOptions } from './components/lh-drawer/lh-drawer'
export { createLhPopconfirmOptions } from './components/lh-popconfirm/lh-popconfirm'
export { createLhPopoverOptions } from './components/lh-popover/lh-popover'
export { createLhTooltipOptions } from './components/lh-tooltip/lh-tooltip'
export { createLhMessageHostOptions } from './message/lh-message-host'
export { createLhLoadingHostOptions } from './loading/lh-loading-host'
export { createLhNotificationHostOptions } from './notification/lh-notification-host'
// M-w9 表单
export { createLhFormOptions } from './components/lh-form/lh-form'
export { createLhFormItemOptions } from './components/lh-form-item/lh-form-item'
export { createLhInputNumberOptions } from './components/lh-input-number/lh-input-number'
export { createLhRateOptions } from './components/lh-rate/lh-rate'
export { createLhSegmentedOptions } from './components/lh-segmented/lh-segmented'
export { createLhSliderOptions } from './components/lh-slider/lh-slider'
export { createLhSelectOptions } from './components/lh-select/lh-select'
export { createLhCascaderOptions } from './components/lh-cascader/lh-cascader'
export { createLhDatePickerOptions } from './components/lh-date-picker/lh-date-picker'
export { createLhTimePickerOptions } from './components/lh-time-picker/lh-time-picker'
export { createLhUploadOptions } from './components/lh-upload/lh-upload'
export { createLhTransferOptions } from './components/lh-transfer/lh-transfer'
export { createLhTreeOptions } from './components/lh-tree/lh-tree'
export { createLhTreeSelectOptions } from './components/lh-tree-select/lh-tree-select'
// M-w10 高难批
export { createLhTableOptions } from './components/lh-table/lh-table'
export { createLhVirtualListOptions } from './components/lh-virtual-list/lh-virtual-list'
export { createLhCalendarOptions } from './components/lh-calendar/lh-calendar'
// M-w11 对齐批（share 后期新组件）
export { createLhLinkOptions } from './components/lh-link/lh-link'
export { createLhTextOptions } from './components/lh-text/lh-text'
export { createLhResultOptions } from './components/lh-result/lh-result'
export { createLhCollapseOptions } from './components/lh-collapse/lh-collapse'
export { createLhCollapseItemOptions } from './components/lh-collapse-item/lh-collapse-item'
export { createLhInputTagOptions } from './components/lh-input-tag/lh-input-tag'
export { createLhAutocompleteOptions } from './components/lh-autocomplete/lh-autocomplete'
export { createLhMentionsOptions } from './components/lh-mentions/lh-mentions'
export { createLhColorPickerOptions } from './components/lh-color-picker/lh-color-picker'
// M-w12 统计图
export { createLhChartOptions } from './components/lh-chart/lh-chart'
// 新组件族批次 3
export { createLhSignatureOptions } from './components/lh-signature/lh-signature'
export { createLhFloatingPanelOptions } from './components/lh-floating-panel/lh-floating-panel'
// 新组件族批次 4
export { createLhNavbarOptions } from './components/lh-navbar/lh-navbar'
export { createLhTabbarOptions } from './components/lh-tabbar/lh-tabbar'
export { createLhActionSheetOptions } from './components/lh-action-sheet/lh-action-sheet'
export { createLhNoticeBarOptions } from './components/lh-notice-bar/lh-notice-bar'
export { createLhBarcodeOptions } from './components/lh-barcode/lh-barcode'

// 命令式服务
export { openLhMessage } from './message'
export type { LhMessageHandle, LhMessageOptions } from './message'
export { showLhLoading, closeLhLoading } from './loading'
export { openLhNotification } from './notification'
export type { LhNotificationHandle, LhNotificationOptions } from './notification'

// 全局配置单例
export { getLhConfig, onLhConfigChange, setLhConfig } from './config-provider/config'
export type { LhWxConfig } from './config-provider/config'
