# AGENTS.md — lh-ui-wxapp（微信小程序原生组件库）

本仓是 lh-ui 家族 **web 血脉** 的微信小程序原生 UI 层。动手前先读根级
`../AGENTS.md`（家族结构、Git 红线、Verification is manual）与
`../docs/wxapp/wxapp组件库计划.md`（本仓实施计划，总纲 D24）。

## 一、定位

- 包名 `@lh-ui/wxapp`，**零第三方框架依赖**：基于微信小程序原生 `Component` 构造器 +
  WXML / WXSS / WXS，不使用 uni-app / Vue / Taro。
- 唯一运行时依赖 `@lh-ui/share`（家族第一方共享层，core 纯函数 + SCSS 唯一样式源）。
  小程序运行时消费其 **cjs `lib/` 产物**。
- 与 `lh-ui-uniapp` 并行不替代：uniapp 面向跨端（H5 + 微信小程序一套代码），本仓面向
  **纯微信小程序原生工程**（零框架开销、零编译链）。

## 二、目录职责

```
miniprogram/           # 微信开发者工具打开的 demo 工程（发包排除，不发布）
src/components/lh-*/   # 组件源：lh-<name>.ts + logic.ts + types.ts + .wxml + .json
src/message/...        # 命令式服务：store + host 组件 + 服务 API
src/config-provider/   # JS 模块单例（小程序无 provide/inject）
src/icon/              # iconfont 产物（icon-map.ts，构建生成禁手改）
src/theme/             # page 令牌注入产物（构建生成禁手改）
scripts/               # 构建与校验脚本（与 uniapp 同源、三端同步）
tests/                 # Vitest：组件逻辑层 + 契约 + registry
docs/                  # VitePress 站（5188，HTML 模拟器）
dist/                  # 构建产物（发包内容，gitignore）
vendor/                # local-share-sync 同步的 share 产物（gitignore）
```

## 三、红线

1. **不持有任何 core / 样式 / 文案副本**：组件逻辑引用 `@lh-ui/share/lib/core/<name>/logic`
   的纯函数；文案走 share locales；仓内出现手写 core / 组件样式副本即为违规。
2. **样式唯一源是 share**：组件 `lh-<name>.wxss` 由 `build-styles.mjs` 生成（禁手改）。
   改样式请改 share 仓 `styles/<name>/index.scss` 后重跑 `pnpm build:styles`。
   例外情形（构建期组件内联 wxss 补丁）必须在此登记理由并加「构建产物」注释标头。
3. **颜色一律 `var(--lh-*, fallback)`**，组件不得自行声明 `--lh-*` 变量。
4. **零第三方框架依赖**：dependencies 永远只有 `@lh-ui/share`；禁止引入任何小程序 UI /
  运行时框架。`link:` / `file:` 联调形态禁止写回 package.json 提交（家族最高约束）。
5. **`dist/`、`vendor/`、构建产物类 wxss 禁手改**。
6. **三端脚本同步**：`build-styles.mjs` / `verify-wxss.mjs` / `build-iconfont.mjs` 与
   `lh-ui-uniapp`（及未来的 `lh-ui-alipay`）同源，改动必须三仓同步并在脚本头注释登记。
7. 第一方符号一律 LH 前缀（常量 `LH_`、类型 `Lh`、BEM `lh-`）；第三方符号不加。

## 四、share 消费机制（本仓必读）

小程序**不经 vite**，没有 alias 联调；微信开发者工具的「构建 npm」把 node_modules 里的包
**原样拷贝**进 `miniprogram_npm/`，TS 不编译。

- **引用路径**：组件内一律 `require('@lh-ui/share/lib/core/<name>/logic')`（显式 cjs 路径，
  不依赖 `exports` 子路径解析——开发者工具对该映射的支持度未实测确认，固定显式路径）。
  **【2026-11-03 已验证回填】** vite/vitest 严格解析 `exports`（share 的 exports 未登记
  `./lib/*` 与 `./es/*` 子路径，走 exports 解析会报 `Missing "./lib/..." specifier`）；
  微信开发者工具「构建 npm」**原样拷贝包文件、不看 exports**，故运行时 `lib/` 显式路径安全。
  由此本仓的三条解析通路分工固定：
  - 运行时（dist js 里的 require）：`@lh-ui/share/lib/...` 显式 cjs 路径
  - vitest：`vitest.config.ts` 存在性守卫 alias 正则重写到本地 `../lh-ui-share/lib`
  - tsc 类型：`tsconfig.json` 的 paths 把 `@lh-ui/share/lib/*` 映射到 `es/*`（lib/ 无 d.ts）
- **本地联动**：`scripts/local-share-sync.mjs` 三级存在性守卫（对齐原生端 `link:tokens`
  家族模式）：同级 `../lh-ui-share` 的 `es/`+`lib/` 存在 → 复制到 gitignore 的 `vendor/`
  → 否则用 `node_modules/@lh-ui/share` → 都没有则报错。`pnpm build` / `test` 前置自动调用，
  也可手动 `pnpm sync:share`。
- 兄弟 share 仓**源码**改动需先在 share 仓跑 `pnpm build` 产出 `es/`+`lib/`，再跑本仓
  `pnpm sync:share`（与原生端 `link:tokens` 语义一致）。
- **回退预案**（若 share npm 产物在小程序运行时出现 DOM/window 引用）：
  构建期把本仓用到的 share 子集打平成单一 CommonJS bundle 随包发布到 `dist/share/`。
  这是构建产物**引用**而非 core 副本（红线 1 的豁免边界，仅此一处）。

## 五、组件四件套约定

- 目录 `src/components/lh-<name>/`：`lh-<name>.ts`（Component options）、`logic.ts`
  （引 share core 纯函数的胶水）、`types.ts`（消费 share core types）、`lh-<name>.wxml`、
  `lh-<name>.json`。
- `json` 固定形态：`{ "component": true, "styleIsolation": "shared", "multipleSlots": true,
  "addGlobalClass": true }`。
- 逻辑层导出纯函数工厂 `createLh<Name>Options()`：Vitest 可在不唤起 Component 构造器时测
  properties 默认值 / observers 行为（单测与 registry 契约的基础）。
- 复杂 class 计算用 **WXS** 内联（数据绑定场景）或 `observers`（响应式场景）；
  事件命名与 vue3 对齐（`bind:click` 等，组件内 `triggerEvent`）。
- 新增组件必须同步：`src/index.ts` 的 `lhComponents` 数组 + demo 页 + 契约测试 +
  docs 页（缺一即不合规，registry 测试反向扫描断言）。

## 六、命令速查（先 `cd lh-ui-wxapp`）

| 任务 | 命令 |
| --- | --- |
| 同步 share 本地产物 | `pnpm sync:share` |
| 完整构建 | `pnpm build`（sync:share → iconfont → styles → tsc components） |
| 样式净化 | `pnpm build:styles` |
| 图标字体 | `pnpm build:iconfont` |
| 组件编译 | `pnpm build:components`（tsc + 拷贝 wxml/wxss/json → dist/components/） |
| WXSS 门禁 | `pnpm verify:wxss`（build 之后跑；`prepublishOnly` 硬卡） |
| 单测 | `pnpm test` |
| 类型 | `pnpm typecheck`（gen-dev-tsconfig 联动兄弟 share 源后 tsc） |
| Lint / 格式化 | `pnpm lint` / `pnpm format` |
| 文档站 | `pnpm docs:dev`（5188）/ `pnpm docs:build` |
| 发版 | `pnpm release`（changeset publish）→ `pnpm release:push` |

**真验证（不可替代）**：微信开发者工具打开 `miniprogram/` → 「构建 npm」→ 编译预览
P0 各组件 demo 页。单测 / typecheck / 门禁通过 ≠ 小程序端可用。

## 七、Read before touching sensitive areas

- `scripts/build-styles.mjs` / `verify-wxss.mjs` / `build-iconfont.mjs`：与 uniapp（及
  alipay）同源，改动前先读 uniapp 对应脚本的三端注释，改后三仓同步。
- `scripts/local-share-sync.mjs`：存在性守卫顺序（本地 → npm → 报错）是家族最高约束的
  体现，不要改成「直接用 npm 包」。
- `miniprogram/project.config.json`：appid 与编译选项，开发者工具可能自动回写
  `project.private.config.json`（已 gitignore）。
- `.changeset/`：发包说明，新增组件一律附 minor changeset（家族约定）。

## 八、Verification is manual

单测、构建、typecheck、lint 由**用户**运行，AI 不自动执行。不要自行跑 `pnpm test*` /
`pnpm build*` / `pnpm typecheck` / `pnpm lint`，除非用户在当次请求中明确授权。交付后列出
命令清单，未经验证的门槛写「已交付（待手动验证）」，不得标 ✅。
