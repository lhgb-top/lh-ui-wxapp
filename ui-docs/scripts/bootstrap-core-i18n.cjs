/**
 * ui-docs 核心模块 · i18n 词典引导生成器（一次性 / 迁移期工具）
 *
 * 从风默宿主 i18n/*.ts 剥离 uiDemo + common 两个顶层段，生成模块自包含词典
 * core/i18n/<locale>.ts（沿用宿主文件格式：export default { ... } as const，
 * 适配后 check-lh-ui 的 extractSegment / keyTree / segmentKeys 解析器零改动）。
 *
 * 迁移完成后 core/i18n/* 为模块真源；宿主 i18n 的 uiDemo 段由 check-lh-ui
 * 反向核对（两树一致），本脚本仅保留作重新引导用。
 *
 * 用法：node ui-docs/scripts/bootstrap-core-i18n.cjs <fengmo 项目根>
 */

'use strict'

const fs = require('fs')
const path = require('path')

const LOCALES = ['zh-CN', 'zh-TW', 'en-US', 'ja-JP', 'ko-KR', 'es', 'ar', 'fr-FR', 'ru']

/** 行级花括号配对抽取顶层段（与 lh-ui-deps.cjs extractSegment 同口径） */
function extractSegment(src, segName) {
  const lines = src.split('\n')
  const startIdx = lines.findIndex((l) => new RegExp(`^  ${segName}: \\{`).test(l))
  if (startIdx < 0) return null
  let depth = 0
  const collected = []
  for (let i = startIdx; i < lines.length; i++) {
    const stripped = lines[i].replace(/\/\*.*?\*\//g, '').replace(/\/\/.*$/, '')
    for (const ch of stripped) {
      if (ch === '{') depth++
      else if (ch === '}') depth--
    }
    collected.push(lines[i])
    if (depth <= 0 && i > startIdx) break
  }
  return depth === 0 ? collected.join('\n') : null
}

function header(locale) {
  const names = {
    'zh-CN': '简体中文',
    'zh-TW': '繁體中文',
    'en-US': 'English',
    'ja-JP': '日本語',
    'ko-KR': '한국어',
    es: 'Español',
    ar: 'العربية',
    'fr-FR': 'Français',
    ru: 'Русский',
  }
  return `/**
 * ui-docs 核心模块 · 词典（${names[locale]}）
 *
 * 模块自包含 i18n：uiDemo 段（文档库框架文案）+ common 段（通用文案子集）。
 * 初版由宿主 i18n/${locale}.ts 的 uiDemo / common 段剥离而来
 *（ui-docs/scripts/bootstrap-core-i18n.cjs）；此后本文件是模块真源。
 */`
}

function main() {
  const hostRoot = process.argv[2]
  if (!hostRoot || !fs.existsSync(path.join(hostRoot, 'i18n'))) {
    console.error('用法：node bootstrap-core-i18n.cjs <风默项目根>')
    process.exit(1)
  }
  const outDir = path.resolve(__dirname, '../core/i18n')
  fs.mkdirSync(outDir, { recursive: true })
  for (const locale of LOCALES) {
    const src = fs.readFileSync(path.join(hostRoot, 'i18n', `${locale}.ts`), 'utf8')
    const seg = (name) => {
      const s = extractSegment(src, name)
      if (!s) throw new Error(`i18n/${locale}.ts 缺少 ${name} 段`)
      // 段文本自带收尾逗号（`  },`），统一去掉再由拼接补上，避免双逗号
      return s.replace(/,(\s*)$/, '$1')
    }
    const uiDemo = seg('uiDemo')
    const common = seg('common')
    const out =
      header(locale) +
      '\n\nexport default {\n' +
      uiDemo +
      ',\n' +
      common +
      ',\n} as const\n'
    fs.writeFileSync(path.join(outDir, `${locale}.ts`), out)
    console.log(`✓ core/i18n/${locale}.ts`)
  }
}

main()
