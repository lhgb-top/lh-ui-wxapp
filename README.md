# @lh-ui/wxapp · 微信小程序原生组件库

lh-ui 家族 web 血脉的**微信小程序原生** UI 层：基于小程序原生 `Component` 构造器 +
WXML / WXSS / WXS，**零第三方框架依赖**，唯一运行时依赖 [`@lh-ui/share`](https://www.npmjs.com/package/@lh-ui/share)
家族共享层（core 纯函数 + SCSS 唯一样式源）。API 与 [lh-ui-plus](https://www.lhgb.top/lhui/vue3/)
（Vue 3）/ react / uniapp 各端逐一对齐。

## 特性

- 🧩 **纯原生零框架**：Component 构造器 + 原生模板，不引入 uni-app / Vue / Taro
- 🎨 **设计语言同源**：令牌 / BEM 类名 / 组件行为与 family 各端一致（share 是唯一源）
- 📦 **源码分发**：npm 安装后开发者工具「构建 npm」即用
- 🛡 **WXSS 白名单门禁**：SCSS 净化管线 + `verify:wxss` CI 硬卡（与 uniapp 同源、三端同步）
- ⚡ **命令式服务**：message / loading 挂载点组件模式，适配小程序无动态挂载的环境

## 安装

```bash
npm i @lh-ui/wxapp @lh-ui/share
```

微信开发者工具：**工具 → 构建 npm**。

`app.wxss` 引入主题与图标（WXSS `@import` 不解析 npm 包名，须相对 `miniprogram_npm` 引用；`usingComponents` 才走包名形态）：

```css
@import './miniprogram_npm/@lh-ui/wxapp/dist/theme/index.wxss';
@import './miniprogram_npm/@lh-ui/wxapp/dist/icon/iconfont.wxss';
```

页面 `.json` 声明组件：

```json
{
 "usingComponents": {
   "lh-button": "@lh-ui/wxapp/dist/components/lh-button/lh-button"
 }
}
```

## 文档

- 在线文档：<https://www.lhgb.top/lhui/wxapp/>
- 实施计划与决策记录：家族 `docs/wxapp/wxapp组件库计划.md`（总纲 D24）
- 本仓规范：[`AGENTS.md`](./AGENTS.md)

## 本地开发（开发者工具预览）

1. `pnpm install`
2. `pnpm build` —— tsc 编译组件 + iconfont + SCSS 净化 + 镜像产物到 demo 工程
3. 微信开发者工具打开 `miniprogram/` 目录（产物已镜像到 `miniprogram_npm`，无需「构建 npm」）

> 家族布局下（同级有 `lh-ui-share` 仓），`pnpm build` 会优先用兄弟仓的 `es/`/`lib/`
> 产物（`local-share-sync.mjs` 三级存在性守卫）；改 share 源码后需先在 share 仓
> 跑 `pnpm build`，再回本仓跑 `pnpm sync:share`。
>
> 文档站首次启动前需在家族根跑一次备案同步：
> `cd .. && node scripts/sync-beian.mjs --only lh-ui-wxapp`（生成 `docs/.beian/beian.json`，真源在 `lh-feng-mo-workspace`）。

## 验证（用户手动）

```bash
pnpm test            # 组件逻辑层单测
pnpm typecheck       # tsc（联动兄弟 share 源码）
pnpm build           # 完整构建
pnpm verify:wxss     # WXSS 白名单门禁
pnpm docs:dev        # 文档站（5188）
```

真验证：**微信开发者工具打开 `miniprogram/` 编译预览**（小程序端的唯一真验证）。

## 核心独立 UI 模块（`ui-docs/`）

仓内另有**核心 UI 模块** `ui-docs/`：一套"原生 UI 说明文档"（20+ 个墨韵视觉组件 +
docsui 原生文档库），不能独立运行，平铺进微信小程序壳子即用。与 `src/` 的家族库
（npm 发布、多端对齐）是**两个独立产品**——家族库代码与发布链不受其影响。

- 真源在 `ui-docs/`，改组件回那里改（契约与同步机制见 `ui-docs/README.md`）
- `pnpm sync:ui-docs`：平铺模块到 `miniprogram/lh-ui/`（demo 壳：首页「核心 UI
  模块」入口 + 令牌碰撞断言 + 就地 tsc 编译），开发者工具打开 `miniprogram/` 预览
- `pnpm check:ui-docs` / `pnpm gen:ui-docs`：模块契约校验与目录生成
- 风默文学用户端（`../lh-feng-mo-mp-weixin`）经 `npm run sync:lh-ui` 消费同一真源，
  `check:lh-ui-sync` 做字节级漂移比对（已接入其 build 链）

## License

[Apache-2.0](./LICENSE) · Copyright 2026 lh-ui
