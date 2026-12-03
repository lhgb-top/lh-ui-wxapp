/**
 * lh-ui · docsui：文档多语言解析器
 *
 * docs/*-doc.ts 的文案字段是九语言映射（LhLocaleMessages），本模块按当前语言
 * 取值：locale → zh-CN → 键树内任意可用值。页面在 onLoad 与语言变更订阅里调用。
 */

/** 文档支持的九语言码（内化自 @lh-ui/share/constants，保持模块零 npm 依赖） */
const LH_LANGUAGE_CONST = {
  zhCN: 'zh-CN',
  zhTW: 'zh-TW',
  enUS: 'en-US',
  jaJP: 'ja-JP',
  koKR: 'ko-KR',
  es: 'es',
  ar: 'ar',
  frFR: 'fr-FR',
  ru: 'ru',
} as const

/** 文档支持的九语言（与宿主 i18n 九语言、LH_LOCALE_OPTIONS 对齐） */
export const LH_DOC_LOCALES: readonly string[] = [
  LH_LANGUAGE_CONST.zhCN,
  LH_LANGUAGE_CONST.zhTW,
  LH_LANGUAGE_CONST.enUS,
  LH_LANGUAGE_CONST.jaJP,
  LH_LANGUAGE_CONST.koKR,
  LH_LANGUAGE_CONST.es,
  LH_LANGUAGE_CONST.ar,
  LH_LANGUAGE_CONST.frFR,
  LH_LANGUAGE_CONST.ru,
]

/** 语言码 → 文案（九语言 map：'zh-CN' / 'zh-TW' / 'en-US' / 'ja-JP' / 'ko-KR' / 'es' / 'ar' / 'fr-FR' / 'ru'） */
export type LhLocaleMessages = Record<string, string>

const ZH_CN = LH_LANGUAGE_CONST.zhCN

/** 取一条多语言文案：当前语言 → zh-CN → 树内任意 → 空串 */
export function lhDocText(rec: Record<string, string> | undefined, locale: string): string {
  if (!rec) return ''
  return rec[locale] ?? rec[ZH_CN] ?? Object.values(rec)[0] ?? ''
}

/** 取当前语言的文档正文 md */
export function lhDocIntro(doc: { introMd: Record<string, string> }, locale: string): string {
  return lhDocText(doc.introMd, locale)
}

/** 取当前语言的 API 三表（desc 已解析为字符串） */
export function lhDocRows(
  doc: { props?: { name: string; meta: string; desc: Record<string, string> }[]; events?: { name: string; meta: string; desc: Record<string, string> }[]; slots?: { name: string; meta: string; desc: Record<string, string> }[] },
  section: 'props' | 'events' | 'slots',
  locale: string,
): { name: string; meta: string; desc: string }[] {
  const rows = doc[section] ?? []
  return rows.map((r) => ({ name: r.name, meta: r.meta, desc: lhDocText(r.desc, locale) }))
}

/** 取当前语言的示例区文案（页面 data.dl 的来源） */
export function lhDocLabels(
  doc: { demo?: Record<string, Record<string, string>> },
  locale: string,
): Record<string, string> {
  const demo = doc.demo ?? {}
  const out: Record<string, string> = {}
  for (const [key, rec] of Object.entries(demo)) {
    out[key] = lhDocText(rec, locale)
  }
  return out
}
