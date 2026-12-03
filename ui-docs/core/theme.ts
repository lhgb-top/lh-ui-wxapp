/**
 * ui-docs 核心模块 · 主题（明暗）状态（自包含，零 npm 依赖）
 *
 * 与宿主 utils/theme.ts 同 API 表面（lhThemeInit / lhGetTheme / lhSetTheme /
 * lhEffectiveTheme / lhThemeClass / lhThemeSubscribe / lhThemeBind / lhThemeUnbind），
 * 组件与文档页 import 路径改指本模块即可零改写。
 *
 * 令牌双通道（见 styles/lh-tokens.wxss）：
 *   - 不设类名时 page 跟随系统 prefers-color-scheme
 *   - .lh-light / .lh-dark 类优先级更高，覆盖系统设置
 * 「跟随系统」时不挂类名，把决定权交给媒体查询；auto 模式由 JS 主动探测
 * （wx.getAppBaseInfo + wx.onThemeChange）并挂显式类名，媒体查询作兜底。
 * 壳子（如风默 app.ts）可通过 setLhUiTheme() 注入宿主主题联动。
 */

export type LhTheme = 'auto' | 'light' | 'dark'

type LhSystemTheme = 'light' | 'dark'

/** 存储键拼接（模块独立键，不与宿主混存） */
const SK_UI = 'lh_ui_'
const STORAGE_THEME = SK_UI + 'theme'

let current: LhTheme = 'auto'
/** 系统外观，仅 auto 模式下参与生效主题的计算 */
let systemTheme: LhSystemTheme = 'light'
const listeners = new Set<(theme: LhTheme) => void>()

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

function detectSystemTheme(): LhSystemTheme {
  try {
    return wx.getAppBaseInfo().theme === 'dark' ? 'dark' : 'light'
  } catch {
    return 'light'
  }
}

/** 生效外观：auto 解析为系统当前外观 */
export function lhEffectiveTheme(theme: LhTheme = current): LhSystemTheme {
  return theme === 'auto' ? systemTheme : theme
}

/** 启动时调用一次：恢复上次的设定并探测系统外观（惰性自初始化） */
export function lhThemeInit(): void {
  if (lhThemeInitDone) return
  lhThemeInitDone = true
  systemTheme = detectSystemTheme()
  const saved = read(STORAGE_THEME)
  if (saved === 'auto' || saved === 'light' || saved === 'dark') current = saved
  // 系统外观变化：auto 模式需重算显式类名；基础库差异用 try/catch 兜住
  try {
    wx.onThemeChange((res) => {
      systemTheme = res.theme === 'dark' ? 'dark' : 'light'
      if (current === 'auto') notify(current)
    })
  } catch {
    /* 不支持 onThemeChange 的基础库回退到媒体查询兜底 */
  }
}

let lhThemeInitDone = false

export function lhGetTheme(): LhTheme {
  if (!lhThemeInitDone) lhThemeInit()
  return current
}

/**
 * 从存储重新同步（壳桥接用）：壳子切换主题后把值写进模块存储键，
 * 文档库首页 onShow 调本函数回到文档库即取最新值。
 */
export function lhThemeResync(): void {
  if (!lhThemeInitDone) return
  const saved = read(STORAGE_THEME)
  if (saved !== 'auto' && saved !== 'light' && saved !== 'dark') return
  if (saved === current) return
  current = saved
  notify(current)
}

/** 通知全部订阅者重算根类名 */
function notify(theme: LhTheme): void {
  listeners.forEach((fn) => fn(theme))
}

export function lhSetTheme(theme: LhTheme): void {
  current = theme
  write(STORAGE_THEME, theme)
  notify(theme)
}

/** 根容器主题类名：auto 时按系统外观解析为显式类（JS 驱动优先于媒体查询） */
export function lhThemeClass(theme: LhTheme = current): string {
  return lhEffectiveTheme(theme) === 'dark' ? 'lh-dark' : 'lh-light'
}

const UNSUB_KEY = '_lhThemeUnsub'

interface LhBindable {
  setData: (data: Record<string, unknown>) => void
  [UNSUB_KEY]?: ((theme: LhTheme) => void) | null
}

/** 注入 data.lhThemeClass 并订阅；与 lhDensityBind 配合使用 */
export function lhThemeBind(page: LhBindable): void {
  page.setData({ lhThemeClass: lhThemeClass() })
  const fn = (theme: LhTheme) => page.setData({ lhThemeClass: lhThemeClass(theme) })
  page[UNSUB_KEY] = fn
  listeners.add(fn)
}

/** 组件级订阅（lh-icon 等组件需按主题重算图标源） */
export function lhThemeSubscribe(fn: (theme: LhTheme) => void): () => void {
  listeners.add(fn)
  return () => listeners.delete(fn)
}

/** onUnload 里调用 */
export function lhThemeUnbind(page: LhBindable): void {
  const fn = page[UNSUB_KEY]
  if (fn) {
    listeners.delete(fn)
    page[UNSUB_KEY] = null
  }
}
