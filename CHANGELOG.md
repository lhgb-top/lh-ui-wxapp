# @lh-ui/wxapp

## 0.1.0

### Minor Changes

- 9cc8916: 原生微信小程序组件库首次立项（总纲 D24，2026-11-03）。M-w1 阶段交付：

  - 仓脚手架：package.json / AGENTS.md / LICENSE / tsconfig / .changeset / .gitignore
  - share 消费机制：`scripts/local-share-sync.mjs` 三级存在性守卫（同级 `../lh-ui-share` 的 `es/`+`lib/` 产物 → npm 包 → 报错），同步到 gitignore 的 `vendor/`；组件内以 `@lh-ui/share/lib/core/<name>/logic` 显式 cjs 路径引用（开发者工具 npm 构建对 `exports` 子路径解析不确定，M-w1 待实测回填结论）
  - 构建管线（与 `lh-ui-uniapp` 同源、三端同步：uniapp / wxapp / alipay）：
    - `build-styles.mjs`：share SCSS → sass → postcss 净化（`:root`→`page`、暗色→`page.dark`、H5-only 规则剔除、逻辑属性物理兜底、通配映射）→ 组件 `lh-*.wxss`
    - `verify-wxss.mjs`：WXSS 白名单门禁（`prepublishOnly` 硬卡，规则与 uniapp 对齐）
    - `build-iconfont.mjs`：share `LH_ICON_SVGS_CONST` → ttf → base64 自足 `iconfont.wxss`（小程序不支持 `<svg>`）
    - `build-components.mjs`：tsc 编译组件 TS → `dist/components/`（开发者工具 npm 构建不编译包内 TS，必须发布 js）
  - P0 组件：button / icon / input / tag / checkbox / radio / switch / dialog / config-provider + message / loading 命令式服务（挂载点组件模式，同 uniapp D-3）
  - demo 工程 `miniprogram/`：微信开发者工具打开即预览（发包排除）
  - 测试：Vitest 测组件逻辑层（`createLh<Name>Options` 纯函数工厂）+ 契约测试（组件 properties ↔ share core types）+ registry 反向扫描
  - docs 站：VitePress（5188，部署 `/lhui/wxapp/`），组件示例用内联静态 HTML 手机框模拟器（D19 模式）

  零第三方框架依赖：运行时 dependencies 唯一 `@lh-ui/share`（家族第一方共享层，不受「不得依赖第三方库」约束）。API 与 vue3 / react / uniapp 对齐，组件 props 契约真源是 share core `types.ts`。

  本地验证（2026-11-03 全链路通过）：typecheck 0 error（联动兄弟 share 源码）、单测 32/32（Vitest）、
  build 全链路（iconfont 37 图标 / styles theme+9 组件 / tsc / demo 镜像 107 文件）、verify:wxss 门禁
  零违规、lint 0 error 0 warning、docs:build 16 页。修复要点：wx.ts options 签名放宽（this/参数
  方差）、枚举类 props cast、lh-config-provider 移入 src/components 对齐 registry、vitest alias 用
  process.cwd() 而非 import.meta.url、tsc 构建绕开 npx 包装器直跑 node。
