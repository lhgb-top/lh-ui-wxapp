/**
 * wxapp 仓 · 核心模块同步到 miniprogram demo 壳（npm run sync:ui-docs）
 *
 * 把 ui-docs/ 核心模块平铺到 miniprogram/lh-ui/（同构前缀，模块内绝对路径
 * '/lh-ui/...' 天然命中），就地 tsc 编译 .ts → .js（不依赖开发者工具的
 * TS 插件覆盖面），并做令牌变量名碰撞断言（模块令牌 vs 家族库令牌）。
 *
 * 产物 miniprogram/lh-ui/ 已 gitignore（同步产物，真源在 ui-docs/）。
 *
 * 与 check-lh-ui 的分工：本脚本做「搬运 + 编译 + 壳侧断言」，
 * check-lh-ui（ui-docs/scripts/）做模块契约完整性校验。
 */

import { execSync, spawnSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')
const SRC = path.join(ROOT, 'ui-docs')
const DEST = path.join(ROOT, 'miniprogram/lh-ui')

const COPY_ENTRIES = ['components', 'docsui', 'core', 'styles', 'manifest.json']

/** 递归拷贝目录/文件 */
function copyEntry(src, dest) {
  if (!fs.existsSync(src)) return
  if (fs.statSync(src).isDirectory()) {
    fs.mkdirSync(dest, { recursive: true })
    for (const name of fs.readdirSync(src)) {
      copyEntry(path.join(src, name), path.join(dest, name))
    }
  } else {
    fs.mkdirSync(path.dirname(dest), { recursive: true })
    fs.copyFileSync(src, dest)
  }
}

/** 递归删除 */
function rmrf(dir) {
  if (!fs.existsSync(dir)) return
  fs.rmSync(dir, { recursive: true, force: true })
}

/** 收集 wxss 中定义的自定义属性名（--lh-xxx） */
function cssVars(wxssPath) {
  if (!fs.existsSync(wxssPath)) return new Set()
  const src = fs.readFileSync(wxssPath, 'utf8')
  return new Set([...src.matchAll(/(--lh-[a-z0-9-]+)\s*:/g)].map((m) => m[1]))
}

/** 递归收集目录下指定后缀文件 */
function walkFiles(dir, exts, acc = []) {
  if (!fs.existsSync(dir)) return acc
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) walkFiles(full, exts, acc)
    else if (exts.some((e) => entry.name.endsWith(e))) acc.push(full)
  }
  return acc
}

/** 模块内是否有 wxss 消费某变量（var(--xxx)） */
function moduleConsumes(varName) {
  const dirs = [path.join(DEST, 'components'), path.join(DEST, 'docsui')]
  const needle = `var(${varName}`
  for (const f of walkFiles(DEST, ['.wxss'])) {
    if (!dirs.some((d) => f.startsWith(d))) continue
    if (fs.readFileSync(f, 'utf8').includes(needle)) return true
  }
  return false
}

/**
 * 令牌碰撞断言：模块令牌与家族库令牌同名变量须满足「模块侧零消费」
 * （同名时家族 page 层声明在 app.wxss 中后引入自然胜出；模块不消费即无副作用）。
 * 同时校验 app.wxss 中模块令牌 import 先于家族 theme import。
 */
function assertNoTokenCollision() {
  const moduleTokens = cssVars(path.join(DEST, 'styles/lh-tokens.wxss'))
  const familyTheme = path.join(ROOT, 'miniprogram/miniprogram_npm/@lh-ui/wxapp/dist/theme/index.wxss')
  const familyTokens = cssVars(familyTheme)
  const overlap = [...moduleTokens].filter((v) => familyTokens.has(v))
  const consumed = overlap.filter((v) => moduleConsumes(v))
  if (consumed.length) {
    throw new Error(
      `令牌变量名碰撞且模块侧有消费：同名变量会互相覆盖：\n      ${JSON.stringify(consumed)}\n      请核对 ui-docs/styles/lh-tokens.wxss 与 ${path.relative(ROOT, familyTheme)}`,
    )
  }
  // app.wxss 顺序断言：模块令牌 import 须在家族 theme import 之前
  const appWxss = fs.readFileSync(path.join(ROOT, 'miniprogram/app.wxss'), 'utf8')
  const moduleIdx = appWxss.indexOf("@import './lh-ui/styles/lh-tokens.wxss'")
  const familyIdx = appWxss.indexOf('@lh-ui/wxapp/dist/theme/index.wxss')
  if (moduleIdx < 0 || familyIdx < 0 || moduleIdx > familyIdx) {
    throw new Error(
      `miniprogram/app.wxss 令牌引入顺序错误：模块令牌（lh-tokens.wxss）须在家族 theme import 之前引入，\n      否则家族 page 层同名变量声明无法胜出。`,
    )
  }
  const note =
    overlap.length > 0
      ? `，同名变量 ${JSON.stringify(overlap)} 模块侧零消费，已按序引入`
      : ''
  console.log(
    `[sync:ui-docs] ✓ 令牌碰撞断言通过（模块 ${moduleTokens.size} 个 / 家族 ${familyTokens.size} 个变量${note}）`,
  )
}

/** 就地编译模块 .ts → .js（types 走 miniprogram-api-typings） */
function compileModuleTs() {
  const tscBin = path.join(ROOT, 'node_modules/typescript/bin/tsc')
  if (!fs.existsSync(tscBin)) {
    throw new Error(`找不到 tsc 入口：${tscBin}（先跑 pnpm install）`)
  }
  const tsconfig = {
    compilerOptions: {
      target: 'ES2018',
      module: 'CommonJS',
      moduleResolution: 'node',
      strict: false,
      noImplicitAny: false,
      esModuleInterop: true,
      allowSyntheticDefaultImports: true,
      removeComments: false,
      sourceMap: false,
      noEmitOnError: true,
      lib: ['ES2018'],
      types: ['miniprogram-api-typings'],
      rootDir: DEST,
      outDir: DEST,
      skipLibCheck: true,
    },
    include: [
      `${path.relative(ROOT, DEST)}/**/*.ts`.split(path.sep).join('/'),
      // 壳层 TS：缓冲页（pages/docs/docs.ts）与 custom-tab-bar/index.ts
      'miniprogram/pages/docs/**/*.ts',
      'miniprogram/custom-tab-bar/**/*.ts',
    ],
    // 显式空 exclude：tsc 默认会把 outDir 从输入中排除，而本场景 outDir 就是
    // 模块目录本身（就地编译）。js 产物不参与编译（allowJs 未开）
    exclude: [],
  }
  const tmpPath = path.join(ROOT, 'tsconfig.ui-docs-sync.json')
  fs.writeFileSync(tmpPath, JSON.stringify(tsconfig, null, 2))
  try {
    const result = spawnSync(process.execPath, [tscBin, '-p', 'tsconfig.ui-docs-sync.json'], {
      cwd: ROOT,
      encoding: 'utf8',
    })
    if (result.status !== 0) {
      throw new Error(`tsc 编译模块失败（退出码 ${result.status}）:\n${result.stdout}${result.stderr}`)
    }
  } finally {
    fs.rmSync(tmpPath, { force: true })
  }
  const tsCount = execSync(`find "${DEST}" -name "*.ts" | wc -l`, { encoding: 'utf8' }).trim()
  const jsCount = execSync(`find "${DEST}" -name "*.js" | wc -l`, { encoding: 'utf8' }).trim()
  console.log(`[sync:ui-docs] ✓ tsc 编译完成（${tsCount} 个 .ts → ${jsCount} 个 .js）`)
}

function main() {
  if (!fs.existsSync(path.join(SRC, 'manifest.json'))) {
    throw new Error('找不到 ui-docs/manifest.json（真源未就位）')
  }
  rmrf(DEST)
  fs.mkdirSync(DEST, { recursive: true })
  for (const entry of COPY_ENTRIES) {
    copyEntry(path.join(SRC, entry), path.join(DEST, entry))
  }
  console.log(`[sync:ui-docs] ✓ 模块已平铺到 miniprogram/lh-ui/（${COPY_ENTRIES.join('、')}）`)
  assertNoTokenCollision()
  compileModuleTs()
  console.log('[sync:ui-docs] ✓ 同步完成：微信开发者工具打开 miniprogram/，文档库入口见首页「核心 UI 模块」')
}

main()
