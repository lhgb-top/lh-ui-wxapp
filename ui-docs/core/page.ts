/**
 * ui-docs 核心模块 · 页面公共绑定（自包含，零 npm 依赖）
 *
 * 与宿主 utils/page.ts 的 lhPageBind/lhPageUnbind 同 API，但去掉了
 * TabBar 相关能力（模块文档页不是 TabBar 页）：一次性接好 i18n / 密度 /
 * 主题三条订阅。data 里会注入：t（文案）、lhClass（根容器类名）、
 * lhLangClass（根容器语言类名）、elderly / simplifyLayout / decorativeAnimation。
 *
 * 第三参 titleKey：原生导航栏标题随语言（json 的 navigationBarTitleText
 * 是静态中文，平台限制无法引用 i18n）；传入后 bind 时设置一次，语言切换
 * 订阅内重设，unbind 时退订。
 */

import {
  lhT,
  lhI18nBind,
  lhI18nSubscribe,
  lhI18nUnbind,
  lhI18nResync,
  lhLangClass,
  type LhBindable,
} from './i18n'
import { lhDensityBind, lhDensityUnbind, lhDensityResync } from './density'
import { lhThemeBind, lhThemeUnbind, lhThemeResync } from './theme'

/** 标题键与退订函数挂在 page 实例上的私有字段名 */
const LH_TITLE_KEY = '_lhTitleKey'
const LH_TITLE_UNSUB = '_lhTitleUnsub'
/** 根容器语言类的退订函数挂在 page 实例上的私有字段名 */
const LH_LANG_UNSUB = '_lhLangUnsub'

interface LhPageBindable extends LhBindable {
  [key: string]: unknown
}

function setNavTitle(titleKey: string): void {
  try {
    wx.setNavigationBarTitle({ title: lhT(titleKey) })
  } catch {
    /* ignore：无导航栏页面（navigationStyle: custom）静默 */
  }
}

export function lhPageBind(
  page: LhPageBindable,
  i18nMap: Record<string, string>,
  titleKey?: string,
): void {
  lhI18nBind(page, i18nMap)
  lhDensityBind(page)
  lhThemeBind(page)
  // 根容器语言类：WXML 根节点拼 {{lhLangClass}} 即让 app.wxss 的语言感知排版生效
  page.setData({ lhLangClass: lhLangClass() })
  page[LH_LANG_UNSUB] = lhI18nSubscribe(() => {
    page.setData({ lhLangClass: lhLangClass() })
  })
  if (titleKey) {
    page[LH_TITLE_KEY] = titleKey
    setNavTitle(titleKey)
    page[LH_TITLE_UNSUB] = lhI18nSubscribe(() => {
      const key = page[LH_TITLE_KEY]
      if (typeof key === 'string') setNavTitle(key)
    })
  }
}

export function lhPageUnbind(page: LhPageBindable): void {
  const unsubLang = page[LH_LANG_UNSUB]
  if (typeof unsubLang === 'function') {
    unsubLang()
    page[LH_LANG_UNSUB] = null
  }
  const unsubTitle = page[LH_TITLE_UNSUB]
  if (typeof unsubTitle === 'function') {
    unsubTitle()
    page[LH_TITLE_UNSUB] = null
  }
  page[LH_TITLE_KEY] = null
  lhI18nUnbind(page)
  lhDensityUnbind(page)
  lhThemeUnbind(page)
}

/**
 * 从存储重新同步三条状态（壳桥接用）。
 *
 * 背景：壳子（如风默设置页）切换语言/主题/密度时把设定写进模块存储键
 * （utils/lh-ui-bridge），但模块单例已初始化时不会自动重读。文档库首页
 * onShow 调本函数：每次回到文档库即取宿主最新状态，已订阅的页面与组件
 * 会随版本号/监听器自动重渲染。
 */
export function lhUiResync(): void {
  lhI18nResync()
  lhThemeResync()
  lhDensityResync()
}
