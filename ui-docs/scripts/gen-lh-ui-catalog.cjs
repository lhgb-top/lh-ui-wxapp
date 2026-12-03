/**
 * ui-docs 核心模块 · 组件目录生成器（npm run gen:lh-ui）
 *
 * 从 manifest.json 的 components/groupOrder 单真源派生入库生成物：
 *   1. <module>/core/catalog.ts（模块内）：LH_UI_GROUPS / LH_UI_COMPONENTS / lhUiGroupCount
 *   2. <module>/docsui/routes.ts（docsui 分包）：LH_DEMO_ROUTES 字面量（保 as const 精确键类型）
 *   3. utils/lh-ui-catalog.ts（仅宿主布局，utils/ 存在时再写）：主包页不能 require
 *      分包 JS（跨分包同步 require 禁止），而 docsui 分包页面可以 require 主包，
 *      故宿主主包需要一份同内容副本（由 check:lh-ui-sync 与模块内 core/catalog.ts 比对）
 *
 * 布局识别见 lh-ui-paths.cjs：wxapp 真源（ui-docs/）与宿主同步副本（lh-ui/）同一份脚本。
 *
 * 生成物入库（同 core/icons.ts 惯例：.ts 入库、.js 编译产物忽略）——宿主没有
 * install 钩子，gitignore 会导致 clone 后缺文件无法编译。
 *
 * check-lh-ui.cjs 直接 require 本模块的 content 函数重算预期内容，校验
 * 「生成物 ↔ 真源」一致性（手改生成物会被发现）。
 */

'use strict'

const fs = require('fs')
const path = require('path')

const { SHELL_ROOT, mRel, existsShell } = require('./lh-ui-paths.cjs')

const ROOT = SHELL_ROOT
const MANIFEST_REL = mRel('lh-ui/manifest.json')
const MANIFEST_PATH = path.join(ROOT, MANIFEST_REL)
const CATALOG_REL = mRel('lh-ui/core/catalog.ts')
const HOST_CATALOG_REL = 'utils/lh-ui-catalog.ts'
const ROUTES_REL = mRel('lh-ui/docsui/routes.ts')

const NAME_RE = /^[a-z][a-z0-9-]*$/

function capitalize(s) {
  return s.charAt(0).toUpperCase() + s.slice(1)
}

/** 加载并做结构校验（返回标准化 manifest） */
function loadManifest() {
  const m = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'))
  if (!Array.isArray(m.groupOrder) || m.groupOrder.length === 0) {
    throw new Error(`${MANIFEST_REL} 缺少非空 groupOrder`)
  }
  if (!Array.isArray(m.components) || m.components.length === 0) {
    throw new Error(`${MANIFEST_REL} 缺少非空 components`)
  }
  const groups = new Set(m.groupOrder)
  const seen = new Set()
  for (const c of m.components) {
    if (typeof c.name !== 'string' || !NAME_RE.test(c.name)) {
      throw new Error(`非法组件名（须匹配 ${NAME_RE}）：${JSON.stringify(c)}`)
    }
    if (!groups.has(c.group)) {
      throw new Error(`组件 ${c.name} 的分组 "${c.group}" 不在 groupOrder ${JSON.stringify(m.groupOrder)}`)
    }
    if (seen.has(c.name)) throw new Error(`components 存在重复组件名：${c.name}`)
    seen.add(c.name)
  }
  return m
}

/** 组件文档页路由（绝对路径） */
function compRoute(m, name) {
  return `${m.subpackageRoot}/pages/${name}/${name}`
}

/** utils/lh-ui-catalog.ts 内容 */
function catalogContent(m) {
  const groupUnion = m.groupOrder.map((g) => `'${g}'`).join(' | ')
  const entries = m.components
    .map((c) => `  { name: '${c.name}', group: '${c.group}', path: '/${compRoute(m, c.name)}' },`)
    .join('\n')
  const groupList = m.groupOrder.map((g) => `'${g}'`).join(', ')
  return `/**
 * ui-docs 核心模块 · 组件目录（生成产物，禁止手工修改）
 *
 * 真源：ui-docs/manifest.json 的 components / groupOrder 清单。
 * 生成器：npm run gen:lh-ui（ui-docs/scripts/gen-lh-ui-catalog.cjs）。
 *
 * 模块内位置：core/catalog.ts —— docsui 分包页面经模块内相对路径 require。
 * 宿主主包页（pages/docs 缓冲页等）不能 require 分包 JS（跨分包同步 require
 * 禁止），宿主布局下同内容副本同步到 utils/lh-ui-catalog.ts（由
 * check:lh-ui-sync 与本文件字节级比对）。
 */

export type LhUiGroup = ${groupUnion}

export interface LhUiComponent {
  /** 组件名（组件目录名 / 文档页目录名 / i18n 键 uiDemo.comp<PascalName> 的词干） */
  name: string
  /** 分组键（与 pages/docs 缓冲页的 ?group= 参数一致） */
  group: LhUiGroup
  /** 文档页路由（绝对路径，页面跳转直接引用） */
  path: string
}

/** 分组展示顺序（docsui 首页分组导航 / 缓冲页分区均按此顺序） */
export const LH_UI_GROUPS: LhUiGroup[] = [${groupList}]

/** 组件清单（顺序即各列表展示顺序；真源 lh-ui/manifest.json） */
export const LH_UI_COMPONENTS: LhUiComponent[] = [
${entries}
]

/** 分组组件数（docsui 首页组头计数 / 缓冲页分区计数；替代旧硬编码） */
export function lhUiGroupCount(group: LhUiGroup): number {
  return LH_UI_COMPONENTS.filter((c) => c.group === group).length
}
`
}

/** 分组注释标签（routes.ts 分段注释用） */
const GROUP_COMMENT = { basic: '基础组件', form: '表单组件', feedback: '反馈组件' }

/** lh-ui/docsui/routes.ts 内容 */
function routesContent(m) {
  const byGroup = m.groupOrder.map((group) => {
    const label = GROUP_COMMENT[group] || group
    const items = m.components
      .filter((c) => c.group === group)
      .map((c) => `  ${c.name}: '/${compRoute(m, c.name)}',`)
      .join('\n')
    return `  // ${label}\n${items}`
  })
  return `/**
 * lh-ui · 文档库路由表（docsui，生成产物，禁止手工修改）
 *
 * 真源：lh-ui/manifest.json 的 components 清单。
 * 生成器：npm run gen:lh-ui（scripts/gen-lh-ui-catalog.cjs）。
 *
 * 模块内页面跳转一律引用本表（禁止散落字面量）；嵌入新宿主时绝对路径
 * 前缀天然生效（宿主根即模块根的同构摆放）；外部入口统一走
 * openLhDocs()（docsui/entry.ts，对齐 Android LhDocs.launch）。
 */

export const LH_DEMO_ROUTES = {
  index: '/${m.subpackageRoot}/pages/index/index',
${byGroup.join('\n')}
} as const
`
}

/** 幂等写入：内容不变则跳过 */
function writeIfChanged(rel, content) {
  const full = path.join(ROOT, rel)
  if (fs.existsSync(full) && fs.readFileSync(full, 'utf8') === content) {
    return false
  }
  fs.mkdirSync(path.dirname(full), { recursive: true })
  fs.writeFileSync(full, content)
  return true
}

function main() {
  const m = loadManifest()
  const changed = []
  if (writeIfChanged(CATALOG_REL, catalogContent(m))) changed.push(CATALOG_REL)
  if (writeIfChanged(ROUTES_REL, routesContent(m))) changed.push(ROUTES_REL)
  // 宿主布局（utils/ 存在）：主包侧副本，与模块内 core/catalog.ts 同内容
  if (existsShell('utils') && writeIfChanged(HOST_CATALOG_REL, catalogContent(m))) {
    changed.push(HOST_CATALOG_REL)
  }
  if (changed.length) {
    console.log(`[gen:lh-ui] ✓ 重新生成：${changed.join('、')}（${m.components.length} 个组件 / ${m.groupOrder.length} 个分组）`)
  } else {
    console.log(`[gen:lh-ui] ✓ 已是最新（${m.components.length} 个组件 / ${m.groupOrder.length} 个分组），无变更`)
  }
}

module.exports = {
  loadManifest,
  catalogContent,
  routesContent,
  CATALOG_REL,
  HOST_CATALOG_REL,
  ROUTES_REL,
  MANIFEST_REL,
  capitalize,
}

if (require.main === module) main()
