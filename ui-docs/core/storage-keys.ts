/**
 * ui-docs 核心模块 · 本地存储键（自包含，零 npm 依赖）
 *
 * 模块独立键空间（lh_ui_ 前缀），与宿主 LH_STORAGE_KEYS 不混存：
 * 壳子与模块可各自独立读写、互不污染。值用前缀拼接写法（与宿主同口径）。
 */

const SK_UI = 'lh_ui_'

export const LH_UI_STORAGE_KEYS = {
  /** 模块语言设定（'system' 或九语言码） */
  locale: SK_UI + 'locale',
  /** 主题（auto/light/dark） */
  theme: SK_UI + 'theme',
  /** 密度档（standard/large/elderly） */
  density: SK_UI + 'density',
  /** 减少动效（'1'/'0'） */
  reduceMotion: SK_UI + 'reduce_motion',
} as const
