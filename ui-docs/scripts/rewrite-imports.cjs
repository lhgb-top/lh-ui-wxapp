/**
 * ui-docs 核心模块 · import 路径重写器（一次性 / 迁移期工具）
 *
 * 把组件与文档页对宿主 utils 的 import 改指向模块内 core/（符号名不变，
 * 只改路径，模板与组件实现零改写）：
 *   docsui/pages 下各组件页    ../../../../utils/{page,i18n,lh-ui-catalog} → ../../../core/{page,i18n,catalog}
 *   components 下各组件目录      ../../../utils/{icons,theme,i18n}          → ../../core/{icons,theme,i18n}
 *   docsui/docs/i18n-doc.ts   @lh-ui/share/constants                      → 内化语言码常量
 *
 * 迁移完成后不再需要；新增组件请直接 import core/。
 */

'use strict'

const fs = require('fs')
const path = require('path')

const MODULE = path.resolve(__dirname, '..')

const PAGE_RULES = [
  ["from '../../../../utils/page'", "from '../../../core/page'"],
  ["from '../../../../utils/i18n'", "from '../../../core/i18n'"],
  ["from '../../../../utils/lh-ui-catalog'", "from '../../../core/catalog'"],
]

const COMP_RULES = [
  ["from '../../../utils/icons'", "from '../../core/icons'"],
  ["from '../../../utils/theme'", "from '../../core/theme'"],
  ["from '../../../utils/i18n'", "from '../../core/i18n'"],
]

const SHARE_IMPORT = "import { LH_LANGUAGE_CONST } from '@lh-ui/share/constants'"

const LANG_CONST_BLOCK = `/** 文档支持的九语言码（内化自 @lh-ui/share/constants，保持模块零 npm 依赖） */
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
} as const`

function walk(dir, acc = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name)
    if (e.isDirectory()) walk(full, acc)
    else if (e.name.endsWith('.ts')) acc.push(full)
  }
  return acc
}

function applyRules(file, rules) {
  let src = fs.readFileSync(file, 'utf8')
  let changed = 0
  for (const [from, to] of rules) {
    if (src.includes(from)) {
      src = src.split(from).join(to)
      changed++
    }
  }
  if (changed) fs.writeFileSync(file, src)
  return changed
}

function main() {
  let total = 0
  // 文档页
  for (const f of walk(path.join(MODULE, 'docsui/pages'))) {
    total += applyRules(f, PAGE_RULES)
  }
  // 组件
  for (const f of walk(path.join(MODULE, 'components'))) {
    total += applyRules(f, COMP_RULES)
  }
  // i18n-doc.ts：内化语言码
  const i18nDoc = path.join(MODULE, 'docsui/docs/i18n-doc.ts')
  let src = fs.readFileSync(i18nDoc, 'utf8')
  if (src.includes(SHARE_IMPORT)) {
    src = src.split(SHARE_IMPORT).join(LANG_CONST_BLOCK)
    fs.writeFileSync(i18nDoc, src)
    total++
  }
  console.log(`✓ 重写完成：${total} 处文件被改写`)
}

main()
