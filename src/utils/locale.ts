/**
 * 文案通路（share lhlocale 单例的组件侧封装）
 *
 * share 的 `@lh-ui/share/locales` 是框架无关的纯事件发射器单例
 * （t / tm / setLocale / subscribe，内置 zh-CN 等 10 语言包）；本模块把
 * 它接到小程序端：
 *   ① 组件 logic / ts 层调 `getLhText(path, fallback)` 取文案（fallback
 *      为组件现有中文兜底，语言包未命中时保持原渲染不变）
 *   ② 语言变更信号走 `onLhLocaleChange`（包装 lhlocale.subscribe 的
 *      version 自增），组件订阅后重算视图
 *   ③ 全局切换：config 单例的 `locale` 字段（setLhConfig({ locale }) 或
 *      <lh-config-provider locale="en-US">）联动 lhlocale.setLocale
 *
 * 【运行时】消费 share cjs lib 产物（构建 npm 原样拷贝，显式路径不看
 * exports）；lhlocale 纯 JS（无 DOM/window），小程序运行时安全。
 */
import { lhlocale } from '@lh-ui/share/lib/locales'
import type { LhComponentLanguage } from '@lh-ui/share/lib/core/shared/types'
import { getLhConfig, onLhConfigChange } from '../config-provider/config'

/** 是否已把 config 单例的 locale 联动到 lhlocale（模块级一次性） */
let localeSynced = false

/** 取文案：share 语言包命中优先，未命中回退 fallback（组件现有中文） */
export function getLhText(path: string, fallback: string): string {
  syncLhLocaleFromConfig()
  return lhlocale.t(path, fallback)
}

/** 取插值文案（如 pagination.total 的 '共 {total} 条'） */
export function getLhTextParams(
  path: string,
  params: Record<string, unknown>,
  fallback: string,
): string {
  syncLhLocaleFromConfig()
  return lhlocale.t(path, params) || fallback
}

/** 订阅语言变更（返回取消订阅函数；组件 detached 时调用） */
export function onLhLocaleChange(listener: () => void): () => void {
  syncLhLocaleFromConfig()
  return lhlocale.subscribe(() => listener())
}

/** config 单例 locale → lhlocale 联动（一次性初始化 + 每次变更同步） */
function syncLhLocaleFromConfig(): void {
  if (!localeSynced) {
    localeSynced = true
    lhlocale.setLocale(getLhConfig().locale as LhComponentLanguage)
    onLhConfigChange((config) => {
      if (config.locale !== lhlocale.getLocale()) {
        lhlocale.setLocale(config.locale as LhComponentLanguage)
      }
    })
  }
}
