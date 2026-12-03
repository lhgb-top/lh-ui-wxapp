/**
 * ui-docs 核心模块 · 边界 + 完整性校验（npm run check:lh-ui，并入 build 链）
 *
 * 机器固化模块契约：
 *   ① app.json 分包页面清单 ↔ manifest.pages 一致（新增组件页须两侧同步）
 *   ② manifest 登记的入口 / appStyles 文件仍然存在
 *   ③ 实际 import 闭包 ⊆ 模块内文件（allowedExternalDeps 为空）——模块自包含、
 *      零外部文件依赖、零 npm 依赖是「复制零适配」的机器边界
 *   ④ 组件六向矩阵：manifest.components ↔ components/lh-* 目录 ↔ docs/*-doc.ts
 *      ↔ docsui/pages 各组件页目录 ↔ routes.ts 键 ↔ app.json 分包 pages
 *   ⑤ manifest.pages 每页 4 件套（.ts/.json/.wxml/.wxss）物理存在
 *   ⑥ core/i18n 九语言词典键树一致（zh-CN 为基准双向 miss/extra），且每个
 *      comp<Pascal> / group<Pascal> 键齐全
 *   ⑦ docs/*-doc.ts 文案字段九语言齐全（introMd / 每个 desc / 每个 demo 值）
 *   ⑧ 生成物一致性：core/catalog.ts / docsui/routes.ts 与 manifest 单真源
 *      内容一致（手改生成物会被发现，「请跑 npm run gen:lh-ui」）
 *   ⑨ 组件 properties ↔ docs/*-doc.ts props 表双向一致
 *   ⑩ 宿主布局时：宿主 i18n 的 uiDemo 段与模块 core/i18n 词典 uiDemo 段键树一致
 *      （防止两侧文案漂移；wxapp 真源布局下无宿主 i18n，跳过）
 *
 * 布局识别见 lh-ui-paths.cjs：wxapp 真源（ui-docs/）与宿主同步副本（lh-ui/）
 * 同一份脚本原地运行。
 *
 * 新增依赖是刻意行为：模块应保持自包含，外部能力请内聚进 core/。
 */

'use strict'

const fs = require('fs')
const path = require('path')

const { SHELL_ROOT, mRel, readShell, existsShell, findAppJson } = require('./lh-ui-paths.cjs')
const { scanLhUiClosure, walkFiles, toPosix, extractSegment, segmentKeys, keyTree } = require('./lh-ui-deps.cjs')
const {
  loadManifest,
  catalogContent,
  routesContent,
  CATALOG_REL,
  ROUTES_REL,
  capitalize,
} = require('./gen-lh-ui-catalog.cjs')

const ROOT = SHELL_ROOT

/** 模块词典九语言（core/i18n/<locale>.ts） */
const I18N_LOCALES = ['zh-CN', 'zh-TW', 'en-US', 'ja-JP', 'ko-KR', 'es', 'ar', 'fr-FR', 'ru']
const I18N_RELS = I18N_LOCALES.map((l) => mRel(`lh-ui/core/i18n/${l}.ts`))

function main() {
  const errors = []
  const manifest = loadManifest()
  const compNames = manifest.components.map((c) => c.name)

  // ① app.json 分包页面清单一致性（风默 app.json / wxapp miniprogram/app.json 两候选）
  const appJsonRel = findAppJson(manifest.subpackageRoot)
  let sub = null
  if (!appJsonRel) {
    errors.push(`未找到含 subPackages root="${manifest.subpackageRoot}" 的 app.json（候选：app.json / miniprogram/app.json）`)
  } else {
    const appJson = JSON.parse(readShell(appJsonRel))
    sub = (appJson.subPackages || []).find((s) => s.root === manifest.subpackageRoot)
    const appPages = sub.pages.map((p) => `${manifest.subpackageRoot}/${p}`)
    const same =
      appPages.length === manifest.pages.length &&
      appPages.every((p) => manifest.pages.includes(p)) &&
      manifest.pages.every((p) => appPages.includes(p))
    if (!same) {
      errors.push(
        `manifest.pages 与 ${appJsonRel} 分包页面不一致\n      app.json: ${JSON.stringify(appPages)}\n    manifest: ${JSON.stringify(manifest.pages)}`,
      )
    }
  }

  // ② 入口与 appStyles 存在性
  for (const f of [mRel(manifest.entry), ...(manifest.appStyles || []).map((s) => mRel('lh-ui/' + s))]) {
    if (!existsShell(f)) errors.push(`manifest 登记的文件已不存在：${f}`)
  }

  // ③ 实际依赖闭包 ⊆ 模块内（自包含边界：外部文件与 npm 依赖都必须为零）
  const { externalFiles, npmSpecifiers } = scanLhUiClosure(ROOT)
  for (const f of externalFiles) {
    errors.push(`自包含边界破损：模块引用了外部文件 ${f}（外部能力请内聚进 core/）`)
  }
  for (const n of npmSpecifiers) {
    errors.push(`自包含边界破损：模块引用了 npm 依赖 ${n}（模块应零 npm 依赖）`)
  }

  // ③-2 禁止目录式 import：微信模块系统无目录/index 回退，require('./x') 只拼
  //     .js 后缀——import 目标落在目录上（无同名 .ts/.js 文件）运行期必报
  //     module not defined（core/i18n 曾踩：见 core/i18n.ts 头注释）
  {
    const FROM_RE_LOCAL = /from\s*['"](\.[^'"]*)['"]/g
    const files = []
    for (const root of [mRel('lh-ui/components'), mRel('lh-ui/docsui'), mRel('lh-ui/core')]) {
      for (const f of walkFiles(path.join(ROOT, root), ['.ts'])) files.push(f)
    }
    for (const f of files) {
      const src = fs
        .readFileSync(f, 'utf8')
        .replace(/\/\*[\s\S]*?\*\//g, ' ')
        .replace(/\/\/.*$/gm, ' ')
      for (const m of src.matchAll(FROM_RE_LOCAL)) {
        const spec = m[1]
        const target = path.resolve(path.dirname(f), spec)
        const asFile = fs.existsSync(target) && fs.statSync(target).isFile()
        const withExt = ['.ts', '.js'].some((e) => fs.existsSync(target + e))
        if (!asFile && !withExt && fs.existsSync(target) && fs.statSync(target).isDirectory()) {
          errors.push(
            `目录式 import（微信无目录回退，运行期必报 module not defined）：${toPosix(
              path.relative(ROOT, f),
            )} 的 '${spec}' 指向目录 ${toPosix(path.relative(ROOT, target))}`,
          )
        }
      }
    }
  }

  // ④ 组件六向矩阵
  const componentsDir = mRel('lh-ui/components')
  if (existsShell(componentsDir)) {
    const compDirs = fs
      .readdirSync(path.join(ROOT, componentsDir), { withFileTypes: true })
      .filter((e) => e.isDirectory() && e.name.startsWith('lh-') && !e.name.startsWith('.'))
      .map((e) => e.name.slice(3))
    const missing = compNames.filter((n) => !compDirs.includes(n))
    const extra = compDirs.filter((n) => !compNames.includes(n))
    if (missing.length || extra.length) {
      errors.push(`组件目录与 manifest.components 不一致：缺 ${JSON.stringify(missing)} / 多 ${JSON.stringify(extra)}`)
    }
  }

  const docsDir = mRel('lh-ui/docsui/docs')
  if (existsShell(docsDir)) {
    const docFiles = fs
      .readdirSync(path.join(ROOT, docsDir))
      .filter((f) => f.endsWith('-doc.ts') && f !== 'i18n-doc.ts')
      .map((f) => f.slice(0, -'-doc.ts'.length))
    const missing = compNames.filter((n) => !docFiles.includes(n))
    const extra = docFiles.filter((n) => !compNames.includes(n))
    if (missing.length || extra.length) {
      errors.push(`docs/*-doc.ts 与 manifest.components 不一致：缺 ${JSON.stringify(missing)} / 多 ${JSON.stringify(extra)}`)
    }
  }

  const pagesDir = mRel('lh-ui/docsui/pages')
  if (existsShell(pagesDir)) {
    const pageDirs = fs
      .readdirSync(path.join(ROOT, pagesDir), { withFileTypes: true })
      .filter((e) => e.isDirectory() && !e.name.startsWith('.') && e.name !== 'index')
      .map((e) => e.name)
    const missing = compNames.filter((n) => !pageDirs.includes(n))
    const extra = pageDirs.filter((n) => !compNames.includes(n))
    if (missing.length || extra.length) {
      errors.push(`docsui/pages/*/ 与 manifest.components 不一致：缺 ${JSON.stringify(missing)} / 多 ${JSON.stringify(extra)}`)
    }
  }

  if (existsShell(ROUTES_REL)) {
    const routeKeys = [...readShell(ROUTES_REL).matchAll(/^  ([A-Za-z0-9_]+): '/gm)]
      .map((m) => m[1])
      .filter((k) => k !== 'index')
    const missing = compNames.filter((n) => !routeKeys.includes(n))
    const extra = routeKeys.filter((n) => !compNames.includes(n))
    if (missing.length || extra.length) {
      errors.push(`routes.ts 键与 manifest.components 不一致：缺 ${JSON.stringify(missing)} / 多 ${JSON.stringify(extra)}`)
    }
  }

  if (sub) {
    const appPageDirs = sub.pages.map((p) => p.split('/')[1]).filter((n) => n !== 'index')
    const missing = compNames.filter((n) => !appPageDirs.includes(n))
    const extra = appPageDirs.filter((n) => !compNames.includes(n))
    if (missing.length || extra.length) {
      errors.push(`app.json 分包 pages 与 manifest.components 不一致：缺 ${JSON.stringify(missing)} / 多 ${JSON.stringify(extra)}`)
    }
  }

  // ⑤ manifest.pages 每页 4 件套物理存在
  for (const p of manifest.pages) {
    for (const ext of ['.ts', '.json', '.wxml', '.wxss']) {
      if (!existsShell(mRel(p) + ext)) errors.push(`页面文件缺失：${mRel(p)}${ext}`)
    }
  }

  // ⑥ core/i18n 九语言词典键树一致 + comp/group 键齐全 + 全树一致
  {
    const required = new Set([
      ...compNames.map((n) => `comp${capitalize(n)}`),
      ...manifest.groupOrder.map((g) => `group${capitalize(g)}`),
    ])
    const trees = {}
    for (const rel of I18N_RELS) {
      if (!existsShell(rel)) {
        errors.push(`模块词典缺失：${rel}`)
        continue
      }
      const seg = extractSegment(readShell(rel), 'uiDemo')
      if (!seg) {
        errors.push(`${rel} 缺少 uiDemo 段`)
        continue
      }
      trees[rel] = segmentKeys(seg)
    }
    const baseRel = I18N_RELS.find((r) => r.endsWith('zh-CN.ts'))
    const base = trees[baseRel]
    if (base) {
      const baseMissing = [...required].filter((k) => !base.has(k))
      if (baseMissing.length) {
        errors.push(`core/i18n/zh-CN.ts uiDemo 段缺少组件/分组键：${JSON.stringify(baseMissing)}`)
      }
      for (const rel of I18N_RELS) {
        if (rel === baseRel || !trees[rel]) continue
        const miss = [...base].filter((k) => !trees[rel].has(k))
        const extra = [...trees[rel]].filter((k) => !base.has(k))
        if (miss.length || extra.length) {
          errors.push(
            `${path.basename(rel)} uiDemo 段与 zh-CN 键树不一致：缺 ${JSON.stringify(miss)} / 多 ${JSON.stringify(extra)}`,
          )
        }
      }
      // 全树一致（uiDemo + common 顶层段）
      const baseTree = keyTree(readShell(baseRel))
      for (const rel of I18N_RELS) {
        if (rel === baseRel || !existsShell(rel)) continue
        const tree = keyTree(readShell(rel))
        const miss = [...baseTree].filter((k) => !tree.has(k))
        const extra = [...tree].filter((k) => !baseTree.has(k))
        if (miss.length || extra.length) {
          errors.push(`${path.basename(rel)} 全树与 zh-CN 键不一致：缺 ${JSON.stringify(miss)} / 多 ${JSON.stringify(extra)}`)
        }
      }
    }
  }

  // ⑦ docs/*-doc.ts 文案字段九语言齐全
  if (fs.existsSync(path.join(ROOT, docsDir))) {
    const docLocales = I18N_LOCALES
    for (const name of compNames) {
      const docPath = path.join(ROOT, docsDir, `${name}-doc.ts`)
      if (!fs.existsSync(docPath)) continue
      const docSrc = fs.readFileSync(docPath, 'utf8')
      const counts = docLocales.map((l) => (docSrc.match(new RegExp(`'${l}':`, 'g')) || []).length)
      const zhCount = counts[0]
      if (zhCount === 0 || !counts.every((c) => c === zhCount)) {
        errors.push(
          `docs/${name}-doc.ts 九语言键数量不一致（应全部相等）：` +
            docLocales.map((l, i) => `${l}=${counts[i]}`).join(' / '),
        )
      }
    }
  }

  // ⑨ 组件 properties ↔ docs/*-doc.ts props 表双向一致
  if (existsShell(componentsDir) && fs.existsSync(path.join(ROOT, docsDir))) {
    for (const name of compNames) {
      const compPath = path.join(ROOT, componentsDir, `lh-${name}`, `lh-${name}.ts`)
      const docPath = path.join(ROOT, docsDir, `${name}-doc.ts`)
      if (!fs.existsSync(compPath) || !fs.existsSync(docPath)) continue
      const compSrc = fs.readFileSync(compPath, 'utf8')
      const realProps = [...compSrc.matchAll(/^    ([A-Za-z][A-Za-z0-9]*): \{ type:/gm)].map((m) => m[1])
      const docSrc = fs.readFileSync(docPath, 'utf8')
      const afterProps = docSrc.split('\n  props: [')[1]
      const propsSeg = afterProps ? afterProps.split('\n  events: [')[0] : ''
      const docProps = [...propsSeg.matchAll(/\{ name: '([^']+)'/g)].map((m) => m[1])
      const missing = realProps.filter((p) => !docProps.includes(p))
      const extra = docProps.filter((p) => !realProps.includes(p))
      if (missing.length || extra.length) {
        errors.push(
          `lh-${name} 组件 properties 与 docs/${name}-doc.ts props 表不一致：缺 ${JSON.stringify(missing)} / 多 ${JSON.stringify(extra)}\n      组件新增 prop 须同步 docs/${name}-doc.ts 的 props 表（并补 introMd 与示例）`,
        )
      }
    }
  }

  // ⑧ 生成物 ↔ 真源一致性
  const generated = [
    [CATALOG_REL, catalogContent(manifest)],
    [ROUTES_REL, routesContent(manifest)],
  ]
  for (const [rel, expected] of generated) {
    if (!existsShell(rel)) {
      errors.push(`生成物缺失：${rel}（请跑 npm run gen:lh-ui）`)
    } else if (readShell(rel) !== expected) {
      errors.push(`生成物与 manifest 单真源不一致：${rel}（请跑 npm run gen:lh-ui 重新生成）`)
    }
  }

  // ⑩ 宿主布局：宿主 i18n uiDemo 段 ↔ 模块词典 uiDemo 段键树一致
  const hostI18n = path.join(ROOT, 'i18n/zh-CN.ts')
  if (fs.existsSync(hostI18n)) {
    const hostI18nFiles = I18N_LOCALES.map((l) => `i18n/${l}.ts`).filter((f) => existsShell(f))
    for (const f of hostI18nFiles) {
      const hostSeg = extractSegment(readShell(f), 'uiDemo')
      const modRel = mRel(`lh-ui/core/i18n/${path.basename(f)}`)
      if (!hostSeg) {
        errors.push(`宿主 ${f} 缺少 uiDemo 段（模块词典为真源后，宿主段应保留并与之对齐）`)
        continue
      }
      if (!existsShell(modRel)) continue
      const modSeg = extractSegment(readShell(modRel), 'uiDemo')
      const hostKeys = segmentKeys(hostSeg)
      const modKeys = segmentKeys(modSeg)
      const miss = [...modKeys].filter((k) => !hostKeys.has(k))
      const extra = [...hostKeys].filter((k) => !modKeys.has(k))
      if (miss.length || extra.length) {
        errors.push(
          `宿主 ${f} uiDemo 段与模块词典不一致：缺 ${JSON.stringify(miss)} / 多 ${JSON.stringify(extra)}\n      模块 core/i18n 为真源；宿主 uiDemo 段供主包缓冲页使用，键树须与之一致`,
        )
      }
    }
  }

  if (errors.length) {
    console.error('[check-lh-ui] ✗ 模块边界/完整性校验失败：')
    for (const e of errors) console.error('  - ' + e)
    process.exit(1)
  }
  console.log(
    `[check-lh-ui] ✓ 通过：${compNames.length} 组件六向矩阵一致，${externalFiles.length} 外部依赖 + ${npmSpecifiers.length} npm 依赖（自包含边界），i18n ${I18N_RELS.length} 语言全树键一致，docs 九语言结构齐全，生成物与真源一致，组件 props 与文档表一致`,
  )
}

main()
