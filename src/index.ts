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
  'lh-radio',
  'lh-switch',
  'lh-dialog',
  'lh-config-provider',
] as const

/** 挂载点组件清单（命令式服务的宿主组件） */
export const LH_WXAPP_HOSTS = ['lh-message-host', 'lh-loading-host'] as const

/** 包元信息 */
export const LH_WXAPP_VERSION = '0.0.0'

// 组件逻辑层纯函数工厂（单测与 TS 使用方消费；组件注册请走 usingComponents）
export { createLhButtonOptions } from './components/lh-button/lh-button'
export { createLhIconOptions } from './components/lh-icon/lh-icon'
export { createLhInputOptions } from './components/lh-input/lh-input'
export { createLhTagOptions } from './components/lh-tag/lh-tag'
export { createLhCheckboxOptions } from './components/lh-checkbox/lh-checkbox'
export { createLhRadioOptions } from './components/lh-radio/lh-radio'
export { createLhSwitchOptions } from './components/lh-switch/lh-switch'
export { createLhDialogOptions } from './components/lh-dialog/lh-dialog'
export { createLhConfigProviderOptions } from './components/lh-config-provider/lh-config-provider'
export { createLhMessageHostOptions } from './message/lh-message-host'
export { createLhLoadingHostOptions } from './loading/lh-loading-host'

// 命令式服务
export { openLhMessage } from './message'
export type { LhMessageHandle, LhMessageOptions } from './message'
export { showLhLoading, closeLhLoading } from './loading'

// 全局配置单例
export { getLhConfig, onLhConfigChange, setLhConfig } from './config-provider/config'
export type { LhWxConfig } from './config-provider/config'
