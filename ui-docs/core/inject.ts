/**
 * ui-docs 核心模块 · 壳注入 API
 *
 * 模块默认**自治**：语言/主题/密度读模块自己的存储键（未设定时按系统值解析），
 * 不依赖任何宿主即可运行（miniprogram demo 壳零接线可用）。
 *
 * 生产壳（如风默 app.ts）可选地在启动与状态变化时注入，让模块跟随宿主：
 *   import { setLhUiLocale, setLhUiTheme, setLhUiDensity } from '/lh-ui/core/inject'
 * 注入同时会写入模块存储键，模块在壳内的后续行为保持一致。
 *
 * 本文件亦经 docsui/entry.ts 再导出一份，便于壳子从单一入口取用。
 */

import { lhSetLocale, lhGetLocale, lhGetLocaleSetting } from './i18n'
import { lhSetTheme, lhGetTheme, lhThemeInit, type LhTheme } from './theme'
import { lhSetDensity, lhGetDensity, lhDensityInit, type LhDensityKey } from './density'

/** 注入宿主当前语言（九语言码）；非法值回落「跟随系统」 */
export function setLhUiLocale(locale: string): void {
  lhSetLocale(locale)
}

/** 取模块当前语言码（未注入时为自治解析值） */
export function getLhUiLocale(): string {
  return lhGetLocale()
}

/** 取模块语言设定档（'system' 或九语言码） */
export function getLhUiLocaleSetting(): string {
  return lhGetLocaleSetting()
}

/** 注入宿主当前主题（auto/light/dark） */
export function setLhUiTheme(theme: LhTheme): void {
  lhThemeInit()
  lhSetTheme(theme)
}

/** 取模块当前主题 */
export function getLhUiTheme(): LhTheme {
  return lhGetTheme()
}

/** 注入宿主当前密度档（standard/large/elderly） */
export function setLhUiDensity(key: LhDensityKey): void {
  lhDensityInit()
  lhSetDensity(key)
}

/** 取模块当前密度档 */
export function getLhUiDensity(): LhDensityKey {
  return lhGetDensity()
}
