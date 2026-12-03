//
// lh-density.js
// 由 lh-feng-mo-design 生成 · 版本 1.4.0 · 请勿手工修改
// 美学基调：东方美学 · 国风宣纸墨色 · 现代科技质感
//
// 小程序的适老布局由 JS 驱动（TabBar 精简、布局开关、动效开关），
// CSS 变量只负责字号/间距/对比度缩放，本文件负责其余结构性决策。
//

export const LH_DENSITY_KEYS = ["standard","large","elderly"]

export const LH_DENSITY_PRESETS = {
  standard: {
    label: "标准",
    scale: 1,
    minTouchTarget: 48,
    primaryTabs: ["literature","blog","community","mine"],
    iconScale: 1,
    simplifyLayout: false,
    decorativeAnimation: true,
    contrastBoost: false,
    styleClass: "",
  },
  large: {
    label: "大字",
    scale: 1.25,
    minTouchTarget: 52,
    primaryTabs: ["literature","blog","community","mine"],
    iconScale: 1.1,
    simplifyLayout: false,
    decorativeAnimation: true,
    contrastBoost: false,
    styleClass: "lh-density-large",
  },
  elderly: {
    label: "适老",
    scale: 1.5,
    minTouchTarget: 56,
    primaryTabs: ["literature","mine"],
    iconScale: 1.25,
    simplifyLayout: true,
    decorativeAnimation: false,
    contrastBoost: true,
    styleClass: "lh-density-elderly",
  },
}

export const LH_READER_TYPOGRAPHY = {
  fontSizeDefault: 17,
  fontSizeMin: 13,
  fontSizeMax: 29,
  fontSizeSteps: 7,
  lineHeightDefault: 2,
  lineHeightMin: 1.4,
  lineHeightMax: 2.6,
  trackingDefaultEm: 0.02,
  trackingMinEm: 0,
  trackingMaxEm: 0.08,
  paragraphSpacingEm: 1.2,
}

export const LH_READER_THEMES = [
  { key: "paper", name: "宣纸", bg: "#FAF6ED", ink: "#2C2A26" },
  { key: "bamboo", name: "竹青", bg: "#E8EDE4", ink: "#26332A" },
  { key: "mist", name: "雾灰", bg: "#EDEBE5", ink: "#2C2A26" },
  { key: "night", name: "夜墨", bg: "#1E1A16", ink: "#C9C2B4" },
]

/**
 * 阅读器 7 档字号（rpx）：阅读器不跟随系统明暗与全局密度，由用户独立调节
 * @param {number} step 0-6
 */
export function lhReaderFontSizeRpx(step) {
  const min = LH_READER_TYPOGRAPHY.fontSizeMin
  const max = LH_READER_TYPOGRAPHY.fontSizeMax
  const steps = LH_READER_TYPOGRAPHY.fontSizeSteps
  const clamped = Math.max(0, Math.min(steps - 1, Math.round(step)))
  return Math.round((min + (max - min) * clamped / (steps - 1)) * 2 * 10) / 10
}

/** 适老档默认取最大字号档 */
export const LH_ELDERLY_READER_STEP = 6
