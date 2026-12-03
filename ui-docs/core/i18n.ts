/**
 * ui-docs 核心模块 · i18n 引擎（自包含，零 npm 依赖）
 *
 * 本文件是 core/i18n.ts（**文件模块**，不能写成 core/i18n/index.ts——
 * 微信模块系统没有目录/index 回退，require('./i18n') 只拼 .js 后缀，
 * 目录式布局会在运行期报 module not defined）。词典在同名子目录
 * core/i18n/<locale>.ts（文件级 import，无回退问题）。
 *
 * 与宿主 utils/i18n 同 API 表面（lhT / lhTm / lhI18nBind / lhI18nSubscribe /
 * lhGetLocale / lhLangClass），组件与文档页 import 路径改指本模块即可零改写。
 *
 * 自治行为：首次取语言时读模块自己的存储键（lh_ui_locale），
 * 「跟随系统」档按 wx.getAppBaseInfo().language 前缀归并解析；
 * 壳子（如风默 app.ts）可通过 setLhUiLocale() 注入宿主语言联动。
 *
 * 语言体系与后端 LhI18nContext 九语言对齐（zh-CN/zh-TW/en-US/ja-JP/ko-KR/es/ar/fr-FR/ru）。
 */

import zhCN from './i18n/zh-CN'
import zhTW from './i18n/zh-TW'
import enUS from './i18n/en-US'
import jaJP from './i18n/ja-JP'
import koKR from './i18n/ko-KR'
import esMessages from './i18n/es'
import arMessages from './i18n/ar'
import frFR from './i18n/fr-FR'
import ruMessages from './i18n/ru'

/** 模块支持的九语言（与宿主 i18n、LH_DOC_LOCALES 对齐） */
export const LH_UI_LOCALES = [
  'zh-CN',
  'zh-TW',
  'en-US',
  'ja-JP',
  'ko-KR',
  'es',
  'ar',
  'fr-FR',
  'ru',
] as const

export type LhUiLocale = (typeof LH_UI_LOCALES)[number]

/** 「跟随系统」档的设定值 */
const LH_UI_LOCALE_SYSTEM = 'system'

/** 存储键拼接：与宿主 LH_STORAGE_KEYS 写法同口径（避开工具误报） */
const SK_UI = 'lh_ui_'
const STORAGE_LOCALE = SK_UI + 'locale'

interface LhUiMessages {
  uiDemo: Record<string, unknown>
  common: Record<string, unknown>
}

const MESSAGES: Record<string, LhUiMessages> = {
  'zh-CN': zhCN as LhUiMessages,
  'zh-TW': zhTW as LhUiMessages,
  'en-US': enUS as LhUiMessages,
  'ja-JP': jaJP as LhUiMessages,
  'ko-KR': koKR as LhUiMessages,
  es: esMessages as LhUiMessages,
  ar: arMessages as LhUiMessages,
  'fr-FR': frFR as LhUiMessages,
  ru: ruMessages as LhUiMessages,
}

let current = 'zh-CN'
/** 设定值：'system' 或九语言码 */
let setting: string = LH_UI_LOCALE_SYSTEM
let initialized = false
let version = 0
const subscribers = new Set<(version: number) => void>()

function read(key: string): string | null {
  try {
    return wx.getStorageSync(key) || null
  } catch {
    return null
  }
}

function write(key: string, value: string): void {
  try {
    wx.setStorageSync(key, value)
  } catch {
    /* ignore */
  }
}

/**
 * 系统语言（wx.getAppBaseInfo().language）→ 最接近的已注册语言。
 * zh-Hant 系（TW/HK/MO/Hant）→ zh-TW，其余 zh → zh-CN；
 * 未覆盖的小语种回落 zh-CN（与宿主 utils/i18n 同口径）。
 */
export function lhResolveSystemLocale(): string {
  let lang = ''
  try {
    lang = (wx.getAppBaseInfo().language || '').toLowerCase()
  } catch {
    return 'zh-CN'
  }
  if (!lang) return 'zh-CN'
  if (lang.startsWith('zh')) {
    return /tw|hk|mo|hant/.test(lang) ? 'zh-TW' : 'zh-CN'
  }
  if (lang.startsWith('en')) return 'en-US'
  if (lang.startsWith('ja')) return 'ja-JP'
  if (lang.startsWith('ko')) return 'ko-KR'
  if (lang.startsWith('es')) return 'es'
  if (lang.startsWith('ar')) return 'ar'
  if (lang.startsWith('fr')) return 'fr-FR'
  if (lang.startsWith('ru')) return 'ru'
  return 'zh-CN'
}

/** 设定值 → 实际语言码（system 档按系统语言解析） */
function resolveSetting(saved: string | null): string {
  if (!saved) return lhResolveSystemLocale()
  if (saved === LH_UI_LOCALE_SYSTEM) return lhResolveSystemLocale()
  return (LH_UI_LOCALES as readonly string[]).includes(saved) ? saved : 'zh-CN'
}

/** 启动时调用一次（惰性自初始化：未显式 init 时首次读取自动执行） */
export function lhI18nInit(): void {
  if (initialized) return
  initialized = true
  setting = read(STORAGE_LOCALE) || LH_UI_LOCALE_SYSTEM
  current = resolveSetting(setting)
}

/**
 * 从存储重新同步（壳桥接用）：
 * 壳子（如风默设置页切换语言后）把设定写进模块存储键，但模块单例已初始化
 * 时不会自动重读。文档库首页 onShow 调本函数，回到文档库即取宿主最新状态。
 */
export function lhI18nResync(): void {
  if (!initialized) return
  const next = read(STORAGE_LOCALE)
  if (next === null || next === setting) return
  setting = next
  current = resolveSetting(next)
  version++
  subscribers.forEach((fn) => fn(version))
}

/** 当前实际语言码（kebab-case，如 zh-CN） */
export function lhGetLocale(): string {
  if (!initialized) lhI18nInit()
  return current
}

/** 用户选定的档位（含 'system'），供壳子回显 */
export function lhGetLocaleSetting(): string {
  if (!initialized) lhI18nInit()
  return setting
}

/** 切换语言：持久化设定并通知订阅者（版本号自增） */
export function lhSetLocale(locale: string): void {
  const next = (LH_UI_LOCALES as readonly string[]).includes(locale)
    ? locale
    : LH_UI_LOCALE_SYSTEM
  setting = next
  write(STORAGE_LOCALE, next)
  current = resolveSetting(next)
  version++
  subscribers.forEach((fn) => fn(version))
}

/** 语言 → 根容器排版类名（与宿主 app.wxss 的语言感知通道同口径） */
const LH_LANG_CLASSES: Record<string, string> = {
  'zh-CN': 'lh-lang-zh',
  'zh-TW': 'lh-lang-zh',
  'ja-JP': 'lh-lang-ja',
  'ko-KR': 'lh-lang-ko',
  'en-US': 'lh-lang-lat',
  es: 'lh-lang-lat',
  'fr-FR': 'lh-lang-lat',
  ru: 'lh-lang-lat',
  ar: 'lh-lang-ar',
}

/** 语言对应的根容器类名（未注册语言回落拉丁组） */
export function lhLangClass(locale?: string): string {
  const code = locale ?? lhGetLocale()
  return LH_LANG_CLASSES[code] ?? 'lh-lang-lat'
}

/** 按点路径取一条文案：当前语言 → zh-CN → 空串；支持 {name} 占位符替换 */
export function lhT(path: string, params?: Record<string, string | number>): string {
  const locale = lhGetLocale()
  const resolve = (loc: string): unknown => {
    const parts = path.split('.')
    let node: unknown = MESSAGES[loc]
    for (const p of parts) {
      node = (node as Record<string, unknown>)?.[p]
      if (node === undefined) return undefined
    }
    return node
  }
  let value = resolve(locale)
  if (value === undefined) value = resolve('zh-CN')
  if (typeof value !== 'string') return ''
  if (params) {
    for (const [k, v] of Object.entries(params)) {
      value = (value as string).split(`{${k}}`).join(String(v))
    }
  }
  return value as string
}

/** 取数组文案（quickStartSteps 等分段文案）：t() 只返回字符串，数组走 tm */
export function lhTm(path: string): string[] {
  const locale = lhGetLocale()
  const resolve = (loc: string): unknown => {
    const parts = path.split('.')
    let node: unknown = MESSAGES[loc]
    for (const p of parts) {
      node = (node as Record<string, unknown>)?.[p]
      if (node === undefined) return undefined
    }
    return node
  }
  let value = resolve(locale)
  if (value === undefined) value = resolve('zh-CN')
  return Array.isArray(value) ? (value as string[]) : []
}

/** 页面实例上挂取消订阅的位置（避开 setData 类型约束） */
const UNSUB_KEY = '_lhI18nUnsub'

export interface LhBindable {
  setData: (data: Record<string, unknown>) => void
  [UNSUB_KEY]: (() => void) | null
}

/**
 * 把文案键预翻译进 data.t，并订阅语言变更。
 *
 * @param page 页面实例（onLoad 里传 this）
 * @param map  data.t 的键 → 文案路径，如 { title: 'uiDemo.title' }
 * @returns 首次翻译结果，可直接用于 data 初始值
 */
export function lhI18nBind(
  page: LhBindable,
  map: Record<string, string>,
): Record<string, string> {
  const compute = (): Record<string, string> => {
    const t: Record<string, string> = {}
    for (const [key, path] of Object.entries(map)) {
      t[key] = lhT(path)
    }
    return t
  }
  page.setData({ t: compute() })
  page[UNSUB_KEY] = lhI18nSubscribe(() => {
    page.setData({ t: compute() })
  })
  return compute()
}

/** onUnload 里调用，避免页面销毁后订阅残留 */
export function lhI18nUnbind(page: LhBindable): void {
  const unsub = page[UNSUB_KEY]
  if (unsub) {
    unsub()
    page[UNSUB_KEY] = null
  }
}

/** 裸订阅语言变更（语言切换时需重渲染结构的场景） */
export function lhI18nSubscribe(fn: (version: number) => void): () => void {
  subscribers.add(fn)
  return () => subscribers.delete(fn)
}
