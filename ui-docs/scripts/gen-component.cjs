/**
 * lh-ui 新组件脚手架（npm run gen:component -- <name> <group>）
 *
 * 对齐 lh-ui-android「加组件 = 清单加一条 + 跑脚本」的体验。一条命令完成新增
 * 组件的全部机械编辑（13 处登记点），手写部分留 TODO：
 *   1. 组件 4 件套桩：lh-ui/components/lh-<name>/{ts,wxml,wxss,json}
 *   2. 文档页 4 件套骨架：lh-ui/docsui/pages/<name>/（含 codeCopy 复制范式）
 *   3. 文档数据桩：lh-ui/docsui/docs/<name>-doc.ts（introMd TODO + 空表）
 *   4. 注册：manifest.json（components + pages，分组按 groupOrder 顺序插入）、
 *      app.json 分包 pages（按 manifest 顺序重建，矩阵校验守一致）
 *   5. i18n ×9：uiDemo 段插入 comp<Pascal> 键（占位值，随后须人工翻译 9 语言）
 *   6. 自动跑 gen:lh-ui（重生成 catalog.ts + routes.ts）与 check:lh-ui 校验
 *
 * 手写留下来的：组件实现、introMd/API 表、wxml 示例面板、（按需）页面交互
 * handler，以及 i18n 九语言翻译（控制台会显式警告）。
 */

'use strict'

const fs = require('fs')
const path = require('path')
const { execFileSync } = require('child_process')

const { loadManifest, capitalize, MANIFEST_REL } = require('./gen-lh-ui-catalog.cjs')
const { SHELL_ROOT, SCRIPTS_DIR, mRel, findAppJson } = require('./lh-ui-paths.cjs')

const ROOT = SHELL_ROOT
const NAME_RE = /^[a-z][a-z0-9-]*$/

/** 模块词典九语言（core/i18n/<locale>.ts） */
const I18N_LOCALES = ['zh-CN', 'zh-TW', 'en-US', 'ja-JP', 'ko-KR', 'es', 'ar', 'fr-FR', 'ru']

function usage() {
  console.error('用法：npm run gen:component -- <name> <group>')
  console.error('  name：组件名（小写字母/数字/-，如 tooltip）；group：basic | form | feedback')
  process.exit(1)
}

function write(rel, content) {
  const full = path.join(ROOT, rel)
  fs.mkdirSync(path.dirname(full), { recursive: true })
  fs.writeFileSync(full, content)
}

function title(name) {
  return capitalize(name)
}

/** 组件 4 件套桩 */
function emitComponent(name) {
  const rel = mRel(`lh-ui/components/lh-${name}`)
  write(
    `${rel}/lh-${name}.ts`,
    `/**
 * lh-ui · ${title(name)}（由 gen-component 脚手架生成）
 *
 * TODO 实现组件：properties（受控语义按 @lh-ui 家族约定）/ wxml / wxss。
 * 最简参考：lh-tag（纯展示组件）；受控参考：lh-switch / lh-radio。
 * 完成后删除本 TODO 块。
 */
Component({
  properties: {
    // TODO 声明组件属性
  },
  data: {},
  methods: {},
})
`,
  )
  write(
    `${rel}/lh-${name}.wxml`,
    `<!--
  lh-ui · ${title(name)}（由 gen-component 脚手架生成）
  TODO 实现：最简参考 lh-tag
-->
<view class="lh-${name}">
  <text class="lh-${name}__text">TODO</text>
</view>
`,
  )
  write(
    `${rel}/lh-${name}.wxss`,
    `/**
 * lh-ui · ${title(name)}（由 gen-component 脚手架生成）
 * 只允许 var(--lh-*) 令牌（经宿主 app.wxss 注入 styles/lh-tokens.wxss）
 */

.lh-${name} {
  /* TODO */
}

.lh-${name}__text {
  /* TODO */
}
`,
  )
  write(
    `${rel}/lh-${name}.json`,
    `{
  "component": true,
  "styleIsolation": "apply-shared",
  "usingComponents": {}
}
`,
  )
}

/** 文档页 4 件套骨架（完整模式：页头 / 目录锚点 / 相邻导航 / 事件回显示例位） */
function emitPage(name, group) {
  const rel = mRel(`lh-ui/docsui/pages/${name}`)
  write(
    `${rel}/${name}.ts`,
    `/**
 * lh-ui · docsui 文档页：${title(name)}
 *
 * 文档数据（docs/${name}-doc.ts）为九语言映射：onLoad 与语言变更订阅里，
 * 经 docs/i18n-doc 的解析器按当前语言取值后 setData（doc / docBlocks / dl）。
 * 由 gen-component 脚手架生成：TODO 补示例交互 handler 与 dl 扩展。
 */

import { lhPageBind, lhPageUnbind } from '../../../core/page'
import { lhGetLocale, lhI18nSubscribe } from '../../../core/i18n'
import { ${name}Doc } from '../../docs/${name}-doc'
import { lhDocIntro, lhDocRows, lhDocLabels } from '../../docs/i18n-doc'
import type { LhResolvedDoc } from '../../docs/types'
import { lhSplitMdChunks, type LhMdChunk } from '../../docs/split'
import { codeCopy } from '../../docs/code-copy'
import { lhDocSiblings, adjacentNav, type LhDocSibling } from '../../docs/adjacent'
import { anchorsMixin } from '../../docs/anchors'

Page({
  ...codeCopy,
  ...adjacentNav,
  ...anchorsMixin,
  data: {
    t: {
      demo: '示例',
      doc: '文档',
      copyCode: '复制代码',
      prevComp: '上一个组件',
      nextComp: '下一个组件',
    },
    lhClass: 'lh-root',
    lhLangClass: 'lh-lang-zh',
    lhThemeClass: '',
    elderly: false,
    simplifyLayout: false,
    decorativeAnimation: true,
    /** 相邻组件（清单顺序派生，首/尾一侧为 null） */
    prevComp: null as LhDocSibling | null,
    nextComp: null as LhDocSibling | null,
    /** 目录条吸附态 / 当前高亮节（docs/anchors.ts 维护） */
    tocFixed: false,
    tocActive: 'demo',
    doc: {} as LhResolvedDoc,
    docBlocks: [] as LhMdChunk[],
    /** 示例区文案（docs/demo 映射按当前语言解析） */
    dl: {} as Record<string, string>,
    /** 文档语言订阅退订函数 */
    _lhDocUnsub: null as (() => void) | null,
  },

  onLoad() {
    lhPageBind(this, {
      name: 'uiDemo.comp${title(name)}',
      groupLabel: 'uiDemo.group${title(group)}',
      demo: 'uiDemo.demoSection',
      doc: 'uiDemo.docSection',
      copyCode: 'common.copyCode',
      back: 'common.back',
      backTitle: 'uiDemo.title',
      prevComp: 'uiDemo.prevComp',
      nextComp: 'uiDemo.nextComp',
    }, 'uiDemo.comp${title(name)}')
    this.renderDoc()
    this._lhDocUnsub = lhI18nSubscribe(() => {
      this.renderDoc()
    })
  },

  onUnload() {
    this._lhDocUnsub?.()
    this._lhDocUnsub = null
    lhPageUnbind(this)
  },

  /** 按当前语言解析文档数据（doc / docBlocks / dl） */
  renderDoc(): void {
    const locale = lhGetLocale()
    this.setData({
      ...lhDocSiblings('${name}'),
      doc: {
        props: lhDocRows(${name}Doc, 'props', locale),
        events: lhDocRows(${name}Doc, 'events', locale),
        slots: lhDocRows(${name}Doc, 'slots', locale),
      } as LhResolvedDoc,
      docBlocks: lhSplitMdChunks(lhDocIntro(${name}Doc, locale)),
      dl: lhDocLabels(${name}Doc, locale),
    })
  },
})
`,
  )
  write(
    `${rel}/${name}.wxml`,
    `<!--
  lh-ui · demo：${title(name)}
  TODO 补示例面板（demo-panel + demo-row + 组件标签）
-->
<view class="{{lhClass}} {{lhLangClass}} {{lhThemeClass}} lh-page">
  <view class="lh-page__inner demo-page__inner">
    <!-- 组件页头：中文名 + 拉丁名 + 分组胶囊 -->
    <view class="demo-head">
      <view class="demo-head__main">
        <text class="demo-head__name">{{t.name}}</text>
        <text class="demo-head__en" aria-hidden="true">${title(name)}</text>
      </view>
      <view class="demo-head__badge" aria-hidden="true">{{t.groupLabel}}</view>
    </view>

    <!-- 页面内目录：跳到示例 / 文档 / Props / Events / Slots（吸附与高亮由 docs/anchors.ts 维护） -->
    <include src="../../partials/toc.wxml" />

    <view class="demo-body">
    <view class="demo-body__demo">
    <view id="sec-demo" class="demo-section">
      <view class="demo-section__title">
        <text class="demo-section__title-text">{{t.demo}}</text>
        <text class="demo-section__title-en" aria-hidden="true">DEMO</text>
      </view>

      <view class="demo-panel">
        <view class="demo-section__title">
          <text class="demo-section__title-text">TODO</text>
        </view>
        <view class="demo-row">
          <!-- TODO: <lh-${name}></lh-${name}> -->
        </view>
      </view>
    </view>
    </view>

    <view id="sec-doc" class="demo-body__doc demo-doc">
      <view class="demo-section__title">
        <text class="demo-section__title-text">{{t.doc}}</text>
        <text class="demo-section__title-en" aria-hidden="true">DOCS</text>
      </view>
      <block wx:for="{{docBlocks}}" wx:key="idx">
        <rich-text wx:if="{{item.kind === 'md'}}" class="lh-md" nodes="{{item.value}}"></rich-text>
        <!-- 代码卡：右上角复制（aria-label 走 common.copyCode，随语言切换） -->
        <view wx:else class="demo-code-wrap">
          <view
            class="demo-code__copy lh-touchable"
            aria-role="button"
            aria-label="{{t.copyCode}}"
            data-code="{{item.value}}"
            catchtap="onCopyCode"
          >
            <lh-icon name="copy" tone="subtle" size="sm" aria-hidden="true"></lh-icon>
          </view>
          <scroll-view scroll-x class="demo-code">
            <text class="demo-code__text">{{item.value}}</text>
          </scroll-view>
        </view>
      </block>
      <include src="../../partials/api-doc.wxml" />
    </view>
    </view>
  </view>
</view>
`,
  )
  write(
    `${rel}/${name}.wxss`,
    `/**
 * lh-ui · docsui 文档页：${title(name)}（由 gen-component 脚手架生成）
 */
@import '../../ui-demo.wxss';

.demo-page__inner {
  padding-bottom: var(--lh-space-xxxl);
}
`,
  )
  write(
    `${rel}/${name}.json`,
    `{
  "navigationBarTitleText": "${title(name)}",
  "usingComponents": {
    "lh-${name}": "/lh-ui/components/lh-${name}/lh-${name}"
  }
}
`,
  )
}

/** 文档数据桩（九语言结构，文案字段须九语言同补，check-lh-ui ⑨ 校验齐全） */
function emitDoc(name) {
  write(
    mRel(`lh-ui/docsui/docs/${name}-doc.ts`),
    `/**
 * lh-ui · 组件文档数据：${title(name)}（由 gen-component 脚手架生成）
 *
 * TODO 补 introMd 九语言（H1 → 说明 → 基础用法 → 变体章节，代码用 xml 围栏；
 *   zh-CN 为基准，其余八语言语义/结构/代码块一一对应）
 * 与 props/events/slots 表（空数组 = 明确无，API 卡片段自动隐藏；
 *   每行 desc 为九语言 map，见 button-doc.ts）。
 * TODO 补 demo：示例区文案键 → 九语言 map（页面 data.dl 的来源）。
 */

import type { LhDocData } from './types'

export const ${name}Doc: LhDocData = {
  introMd: {
    'zh-CN': [
      '# ${title(name)}',
      '',
      'TODO 说明：组件用途与使用约束。',
      '',
      '## 基础用法',
      '',
      '\`\`\`xml',
      '<lh-${name}></lh-${name}>',
      '\`\`\`',
    ].join('\\n'),
    'zh-TW': [
      '# ${title(name)}',
      '',
      'TODO 說明：組件用途與使用約束。',
      '',
      '## 基礎用法',
      '',
      '\`\`\`xml',
      '<lh-${name}></lh-${name}>',
      '\`\`\`',
    ].join('\\n'),
    'en-US': '', 'ja-JP': '', 'ko-KR': '', 'es': '', 'ar': '', 'fr-FR': '', 'ru': '',
  },
  props: [],
  events: [],
  slots: [],
}
`,
  )
}

/** manifest.json 插入组件（groupOrder 分组顺序内），并按序重建 pages */
function patchManifest(name, group) {
  const file = path.join(ROOT, MANIFEST_REL)
  const m = JSON.parse(fs.readFileSync(file, 'utf8'))
  const components = m.components.filter((c) => c.name !== name)
  const insertAt = components.findIndex((c) => c.group !== group && m.groupOrder.indexOf(c.group) > m.groupOrder.indexOf(group))
  if (insertAt < 0) components.push({ name, group })
  else components.splice(insertAt, 0, { name, group })
  m.components = components
  m.pages = [`${m.subpackageRoot}/pages/index/index`, ...components.map((c) => `${m.subpackageRoot}/pages/${c.name}/${c.name}`)]
  fs.writeFileSync(file, JSON.stringify(m, null, 2) + '\n')
}

/** app.json 分包 pages 按 manifest 顺序重建（顺序即组件清单顺序） */
function patchAppJson(manifest) {
  const appJsonRel = findAppJson(manifest.subpackageRoot)
  if (!appJsonRel) throw new Error(`app.json 缺少 subPackages root="${manifest.subpackageRoot}"`)
  const file = path.join(ROOT, appJsonRel)
  const app = JSON.parse(fs.readFileSync(file, 'utf8'))
  const sub = (app.subPackages || []).find((s) => s.root === manifest.subpackageRoot)
  if (!sub) throw new Error(`app.json 缺少 subPackages root="${manifest.subpackageRoot}"`)
  sub.pages = ['pages/index/index', ...manifest.components.map((c) => `pages/${c.name}/${c.name}`)]
  fs.writeFileSync(file, JSON.stringify(app, null, 2) + '\n')
}

/** i18n ×9：uiDemo 段插入 comp<Pascal> 键（占位值，须人工翻译） */
function patchI18n(name, i18nFiles) {
  const key = `comp${title(name)}`
  const placeholder = title(name)
  const line = `    ${key}: '${placeholder}',`
  const patched = []
  for (const rel of i18nFiles) {
    const file = path.join(ROOT, rel)
    const src = fs.readFileSync(file, 'utf8')
    if (src.includes(`${key}:`)) continue
    // 插在 compCount（组头计数键，九语言都在）之前
    const m = src.match(/^    compCount:/m)
    if (!m) throw new Error(`${rel} 找不到 compCount 键（uiDemo 段结构异常）`)
    const updated = src.slice(0, m.index) + line + '\n' + src.slice(m.index)
    fs.writeFileSync(file, updated)
    patched.push(rel)
  }
  return patched
}

function run(script) {
  execFileSync(process.execPath, [path.join(SCRIPTS_DIR, script)], { stdio: 'inherit' })
}

function main() {
  const [, , name, group] = process.argv
  if (!name || !group) usage()
  if (!NAME_RE.test(name)) {
    console.error(`非法组件名 ${JSON.stringify(name)}（须匹配 ${NAME_RE}）`)
    usage()
  }

  const manifest = loadManifest()
  if (!manifest.groupOrder.includes(group)) {
    console.error(`非法分组 ${JSON.stringify(group)}，可选：${JSON.stringify(manifest.groupOrder)}`)
    usage()
  }
  if (manifest.components.some((c) => c.name === name)) {
    console.error(`组件 ${name} 已存在于 manifest.components`)
    process.exit(1)
  }
  if (fs.existsSync(path.join(ROOT, mRel('lh-ui/components'), `lh-${name}`))) {
    console.error(`组件目录 lh-ui/components/lh-${name} 已存在`)
    process.exit(1)
  }
  const i18nFiles = I18N_LOCALES.map((l) => mRel(`lh-ui/core/i18n/${l}.ts`))

  console.log(`[gen:component] 脚手架 lh-${name}（分组 ${group}）…`)
  emitComponent(name)
  emitPage(name, group)
  emitDoc(name)
  patchManifest(name, group)
  const patchedManifest = loadManifest()
  patchAppJson(patchedManifest)
  const patchedI18n = patchI18n(name, i18nFiles)

  console.log('[gen:component] 重生成目录与路由…')
  run('gen-lh-ui-catalog.cjs')
  console.log('[gen:component] 跑完整性校验…')
  run('check-lh-ui.cjs')

  console.log(`
[gen:component] ✓ 完成：lh-${name}（${patchedI18n.length} 份 i18n 已插入占位键）
  手写 TODO（脚本不会替你做）：
  1. 组件实现：lh-ui/components/lh-${name}/（properties/wxml/wxss）
  2. 文档数据：lh-ui/docsui/docs/${name}-doc.ts（introMd + API 表）
  3. 示例面板：lh-ui/docsui/pages/${name}/${name}.wxml（含交互 handler）
  4. ⚠ i18n 九语言翻译：当前占位值 '${title(name)}'（键 uiDemo.comp${title(name)}）`)
}

main()
