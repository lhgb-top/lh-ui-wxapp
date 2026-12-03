/**
 * ui-docs 核心模块 · docsapp 生成器（npm run gen:docsapp）
 *
 * 参考 lh-ui-android 的 :docsapp（极薄壳独立文档 APP），生成一个可独立打开、
 * 上传的微信小程序工程：内容 100% 复用模块（components + docsui + core），
 * 壳只做主题初始化（i18n / 密度 lazy 自取）。
 *
 * 模块自包含（零外部文件依赖、零 npm 依赖）后，docsapp 大幅简化：
 * 不再需要外部依赖闭包平铺、不再需要 i18n 段级裁剪（模块词典本就只有
 * uiDemo + common）、不再需要 npm install（无运行时 npm 依赖）。
 *
 *   1. 读 manifest.json（嵌入契约）+ 找到含模块分包的 app.json
 *   2. 平铺：模块 {components, docsui, core, styles}（相对/绝对路径零修改命中）
 *   3. 壳模板：app.json / app.ts / app.wxss / project.config.json / package.json / README
 *      （app.wxss 从宿主版裁剪 TabBar 死样式，令牌 import 重写指向模块内 styles）
 *
 * 产物 <module>/docsapp/ 是生成物：禁止手改，改源请回 wxapp 仓 ui-docs/
 * 再重新生成（风默布局下为 npm run gen:docsapp）。
 *
 * 布局识别见 lh-ui-paths.cjs。wxapp 布局下宿主侧静态件（tsconfig / typings /
 * build-npm.cjs）不存在时自动跳过（该布局生成的 docsapp 只保留源码与壳配置）。
 */

'use strict'

const fs = require('fs')
const path = require('path')

const { SHELL_ROOT, mRel } = require('./lh-ui-paths.cjs')
const { scanLhUiClosure } = require('./lh-ui-deps.cjs')

const ROOT = SHELL_ROOT
const MODULE_REL = mRel('lh-ui')
const DOCSAPP = path.join(ROOT, MODULE_REL, 'docsapp')
const GENERATED_NOTE = '本文件由 npm run gen:docsapp 生成，禁止手工修改（改源回 wxapp 仓 ui-docs/ 重新生成）'

function readJson(rel) {
  return JSON.parse(fs.readFileSync(path.join(ROOT, rel), 'utf8'))
}

function rmrf(target) {
  if (!fs.existsSync(target)) return
  // Windows 偶发句柄锁（node_modules / 工具扫描）：退避重试 → 逐级删子项 → OS 级 rm 兜底
  try {
    fs.rmSync(target, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 })
  } catch (err) {
    try {
      for (const entry of fs.readdirSync(target)) {
        fs.rmSync(path.join(target, entry), { recursive: true, force: true, maxRetries: 5, retryDelay: 200 })
      }
      fs.rmSync(target, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 })
    } catch {
      try {
        // Git Bash / POSIX 的 rm 更强硬；Windows cmd 下该兜底无效时抛原错
        require('node:child_process').execSync(`rm -rf "${target}"`, { stdio: 'ignore' })
      } catch {
        throw err
      }
    }
  }
}

/** .js 存在同名 .ts 兄弟 → 是 tsc 编译产物，跳过；其余一律拷贝 */
function shouldCopy(absPath) {
  if (!absPath.endsWith('.js')) return true
  return !fs.existsSync(absPath.slice(0, -3) + '.ts')
}

function copyTree(srcRel, destRel) {
  const src = path.join(ROOT, srcRel)
  const dest = path.join(DOCSAPP, destRel)
  if (!fs.existsSync(src)) return 0
  let count = 0
  const walk = (dir, out) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const s = path.join(dir, entry.name)
      const d = path.join(out, entry.name)
      if (entry.isDirectory()) walk(s, d)
      else if (entry.isFile() && shouldCopy(s)) {
        fs.mkdirSync(path.dirname(d), { recursive: true })
        fs.copyFileSync(s, d)
        count++
      }
    }
  }
  walk(src, dest)
  return count
}

/** 自包含不变量：模块有零外部依赖时 docsapp 才成立（有则需人工处理平铺） */
function assertSelfContained(closure) {
  if (closure.externalFiles.length || closure.npmSpecifiers.length) {
    console.error('[gen-docsapp] ✗ 模块不再是自包含：')
    for (const f of closure.externalFiles) console.error('  - 外部文件：' + f)
    for (const n of closure.npmSpecifiers) console.error('  - npm 依赖：' + n)
    console.error('  docsapp 平铺逻辑只预期自包含模块；请先跑 npm run check:lh-ui')
    process.exit(1)
  }
}

/** 宿主 app.wxss 中与 docsapp 无关的 TabBar 规则（docsapp 无自定义 TabBar，全为死样式） */
const STRIPPED_WXSS = ['.lh-page__scroll', '--lh-tabbar-gap', '.lh-tabbar-safe', '--lh-mask']

/** 从宿主 app.wxss 裁剪出 docsapp 专用版：剔除 TabBar 规则与 lh-paper 业务装饰层，
 *  令牌 @import 重写指向模块内 styles（docsapp 无宿主 styles 目录） */
function slimAppWxss(src) {
  const importRegex = /@import\s+'\.\/styles\/lh-tokens\.wxss';/
  if (!importRegex.test(src)) {
    throw new Error("宿主 app.wxss 缺少 '@import './styles/lh-tokens.wxss''（令牌引入口径变了？）")
  }
  const blocks = src.split(/\n\s*\n/).filter((b) => !STRIPPED_WXSS.some((kw) => b.includes(kw)))
  const dropped = src.split(/\n\s*\n/).length - blocks.length
  const header = `/**
 * ui-docs docsapp · 全局样式（生成产物：由 ui-docs/scripts/gen-docsapp.cjs 从宿主 app.wxss 裁剪）
 *
 * 裁剪：剔除 TabBar 相关规则（${STRIPPED_WXSS.join(' / ')}）与 lh-paper 业务装饰层
 * （docsui 不消费）——令牌 import 重写指向模块内 styles/lh-tokens.wxss。
 */
`
  // 去掉原始文件头注释块（第一段若为注释）、重写令牌 import、剔除 lh-paper import
  const body = blocks
    .filter((b, i) => !(i === 0 && b.trimStart().startsWith('/*')))
    .join('\n\n')
    .replace(importRegex, "@import './lh-ui/styles/lh-tokens.wxss';")
    .replace(/@import\s+'\.\/styles\/lh-paper\.wxss';\n?/, '')
  return { content: header + body + '\n', dropped }
}

function writeShell(appJson, manifest, hostPkg) {
  // app.json：文档页全部提升为主包页（无 tabBar、无业务页、无分包）
  const docsAppJson = {
    pages: manifest.pages.slice(),
    usingComponents: appJson.usingComponents,
    window: { ...appJson.window, navigationBarTitleText: 'lh-ui 组件文档' },
    darkmode: true,
    themeLocation: 'theme.json',
    requiredPrivateInfos: [],
    sitemapLocation: 'sitemap.json',
    lazyCodeLoading: 'requiredComponents',
    style: 'v2',
  }
  fs.writeFileSync(path.join(DOCSAPP, 'app.json'), JSON.stringify(docsAppJson, null, 2) + '\n')

  // app.ts：极薄壳——主题注册系统外观监听（auto 档）；i18n / 密度 lazy 自取
  fs.writeFileSync(
    path.join(DOCSAPP, 'app.ts'),
    `/**
 * ui-docs docsapp 入口（${GENERATED_NOTE}）
 *
 * 极薄壳：主题注册系统外观变化监听；i18n 与密度由模块 core lazy 自取
 * （模块自治，读自己的 lh_ui_* 存储键）。无登录态、无 WS、无业务路由。
 */

import { lhThemeInit } from './lh-ui/core/theme'

App({
  onLaunch() {
    lhThemeInit()
  },
})
`,
  )

  // project.config.json：以宿主配置为蓝本，替换 appid / 工程名 / 打包排除项
  const pc = readJson('project.config.json')
  pc.appid = 'touristappid'
  pc.projectname = 'lh-ui-docsapp'
  pc.description = `lh-ui 组件文档 · 独立小程序（${GENERATED_NOTE}）`
  pc.packOptions = {
    ignore: [
      { value: 'node_modules', type: 'folder' },
      { value: 'scripts', type: 'folder' },
      { value: 'typings', type: 'folder' },
      { value: 'tsconfig.json', type: 'file' },
      { value: 'package.json', type: 'file' },
      { value: 'package-lock.json', type: 'file' },
      { value: '.npmrc', type: 'file' },
    ],
    include: [],
  }
  fs.writeFileSync(path.join(DOCSAPP, 'project.config.json'), JSON.stringify(pc, null, 2) + '\n')

  // package.json：零运行时依赖（模块自包含）；devDeps 继承宿主（tsc 用）
  const docsPkg = {
    name: 'lh-ui-docsapp',
    version: hostPkg.version,
    description: `lh-ui 组件文档 · 独立小程序（${GENERATED_NOTE}）`,
    private: true,
    scripts: {
      tsc: 'tsc --noEmit',
      'build:tsc': 'tsc',
    },
    devDependencies: hostPkg.devDependencies,
  }
  fs.writeFileSync(path.join(DOCSAPP, 'package.json'), JSON.stringify(docsPkg, null, 2) + '\n')

  // README：生成产物声明 + 构建步骤
  fs.writeFileSync(
    path.join(DOCSAPP, 'README.md'),
    `# lh-ui · 独立文档小程序（docsapp）

> **生成产物，禁止手工修改。** 由 \`npm run gen:docsapp\` 生成，
> 源码唯一真源为 wxapp 仓 \`lh-ui-wxapp/ui-docs/\`（components + docsui +
> core + manifest.json 契约）。对齐 lh-ui-android 的 \`:docsapp\`——独立打包
> 与嵌入宿主看到完全一致的文档 UI。

## 构建

\`\`\`bash
npm install          # devDependencies（tsc 编译用；无运行时依赖）
npm run build:tsc    # TS→JS（开发者工具的 TS 自动编译不可用）
\`\`\`

然后微信开发者工具打开本目录（首次：清缓存 → 重新编译）。
\`appid\` 为占位 \`touristappid\`——正式发布前在 project.config.json 替换为
文档小程序自己的 appid。

## 内容范围

- 页面：docsui 全部文档页（首页分组导航 + 各组件「示例 + 文档」页）
- 模块完整自包含：core/ 内核（i18n 九语言词典 / 图标 / 主题 / 密度）、
  styles 令牌随模块平铺，零外部文件依赖、零 npm 运行时依赖
- app.wxss 经裁剪：剔除宿主 TabBar 相关规则与 lh-paper 业务装饰层，
  令牌 import 重写指向模块内 styles/lh-tokens.wxss
`,
  )
}

function main() {
  const manifest = readJson(mRel('lh-ui/manifest.json'))
  const appJson = readJson('app.json')
  const hostPkg = readJson('package.json')
  assertSelfContained(scanLhUiClosure(ROOT))

  console.log('[gen-docsapp] 清空旧产物并重新生成…')
  rmrf(DOCSAPP)
  fs.mkdirSync(DOCSAPP, { recursive: true })

  // 1) 模块树平铺（components / docsui / core：相对与绝对路径零修改命中）
  const nComp = copyTree(`${MODULE_REL}/components`, 'lh-ui/components')
  const nDocs = copyTree(`${MODULE_REL}/docsui`, 'lh-ui/docsui')
  const nCore = copyTree(`${MODULE_REL}/core`, 'lh-ui/core')

  // 2) 模块 styles 整目录（拷进模块树内 lh-ui/styles，保持相对结构：
  // core/density.ts 引 '../styles/lh-density'、docsui/ui-demo.wxss 引
  // '../../styles/lh-md.wxss' 零修改命中；appStyles 按_manifest 声明校验存在）
  const nStyles = copyTree(`${MODULE_REL}/styles`, 'lh-ui/styles')
  for (const rel of manifest.appStyles || []) {
    if (!fs.existsSync(path.join(DOCSAPP, 'lh-ui', rel))) {
      throw new Error(`manifest.appStyles 登记的文件未随 styles 平铺：lh-ui/${rel}`)
    }
  }

  // 3) 工程静态件（宿主侧；wxapp 布局不存在则跳过）
  const staticFiles = ['theme.json', 'sitemap.json', 'tsconfig.json', '.npmrc', 'typings/index.d.ts']
  for (const rel of staticFiles) {
    const src = path.join(ROOT, rel)
    if (fs.existsSync(src)) {
      fs.mkdirSync(path.dirname(path.join(DOCSAPP, rel)), { recursive: true })
      fs.copyFileSync(src, path.join(DOCSAPP, rel))
    }
  }
  const wxssSlim = slimAppWxss(fs.readFileSync(path.join(ROOT, 'app.wxss'), 'utf8'))
  fs.writeFileSync(path.join(DOCSAPP, 'app.wxss'), wxssSlim.content)

  // 4) 壳模板
  writeShell(appJson, manifest, hostPkg)

  const cwdRel = path.relative(ROOT, DOCSAPP).split(path.sep).join('/')
  console.log(
    `[gen-docsapp] ✓ 完成：${cwdRel}/
  - 文档页 ${manifest.pages.length}（主包，首页 = docsui index）
  - 组件文件 ${nComp} + 文档页文件 ${nDocs} + 内核文件 ${nCore} + 样式文件 ${nStyles}
  - app.wxss 剔除 ${wxssSlim.dropped} 个 TabBar 规则块
后续构建：
  cd ${cwdRel} && npm install && npm run build:tsc
  微信开发者工具打开 ${cwdRel}（appid 为占位，正式发布前替换）`,
  )
}

main()
