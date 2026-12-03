# ui-docs · 核心独立 UI 模块

**定位**：一套"原生 UI 说明文档"——20+ 个墨韵视觉的 UI 组件 + docsui 原生文档库。
**不能独立运行**，必须平铺进微信小程序的壳子（复制进工程根即用）。
两个壳子消费它：

- `lh-ui-wxapp/miniprogram/`（开发/真验证壳，`npm run sync:ui-docs` 平铺）
- 风默文学用户端 `lh-feng-mo-mp-weixin`（生产壳，`npm run sync:lh-ui` 平铺）

**真源在这里**（本目录）。改动回这里改，禁止在壳子里直接改副本——同步脚本的
字节级比对（check:lh-ui-sync / sync 脚本内断言）会拦截漂移。

## 目录结构

```
ui-docs/
├── README.md            本契约
├── manifest.json        机器可读契约（组件清单 components/groupOrder + 页面清单 +
│                        appStyles 令牌声明；check-lh-ui / gen-lh-ui-catalog /
│                        gen-component / gen-docsapp 共同消费，单一真源）
├── components/          UI 组件（lh-<name>/ 四件套；API 对齐 @lh-ui 家族契约，
│                        视觉走墨韵令牌；互引一律绝对路径 /lh-ui/components/...）
├── docsui/              可嵌入文档库（app.json 分包；21+ 页：首页分组导航 +
│                        每组件「示例 + 文档」页；组件页 = 示例区 + 文档区 +
│                        API 卡片列表 + 目录锚点 + 相邻组件导航）
│   ├── entry.ts         单一入口 openLhDocs() + 壳注入 API 再导出
│   ├── routes.ts        分包内路由表 LH_DEMO_ROUTES（生成产物，gen:lh-ui 派生）
│   └── docs/            文档数据：每组件一份 <name>-doc.ts
│                        （introMd / API 三表 desc / demo 文案均为九语言映射）
├── core/                【模块自包含内核】零 npm 依赖、零外部文件依赖
│   ├── i18n/            index.ts（locale 引擎 + lhT/Subscribe/Bind）+ 九语言词典
│   ├── icons.ts         base64 SVG 图标数据 + 运行期烘焙（生成产物）
│   ├── theme.ts         明暗状态（auto/light/dark）+ 存储 + 订阅
│   ├── density.ts       密度档（standard/large/elderly，适老结构性决策）
│   ├── page.ts          lhPageBind/Unbind（i18n + 密度 + 主题三订阅）+ lhUiResync
│   ├── markdown.ts      lhMdToHtml 零依赖子集解析
│   ├── storage-keys.ts  模块独立存储键（lh_ui_* 前缀）
│   ├── catalog.ts       组件目录（生成产物，gen:lh-ui 派生；宿主主包另有同内容副本）
│   └── inject.ts        壳注入 API：setLhUiLocale / setLhUiTheme / setLhUiDensity
├── styles/              令牌与文档样式（lh-tokens.wxss / lh-md.wxss / lh-density.js，
│                        随模块走；壳 app.wxss 需 @import lh-tokens.wxss）
└── scripts/             模块脚本（双布局识别，wxapp 真源与风默宿主同一份原地运行）
    ├── lh-ui-paths.cjs        布局识别（ui-docs/ vs lh-ui/）
    ├── check-lh-ui.cjs        边界 + 完整性校验（六向矩阵 / 自包含 / 九语言 / props↔文档）
    ├── gen-lh-ui-catalog.cjs  catalog / routes / 宿主主包 catalog 副本生成
    ├── gen-component.cjs      新组件脚手架（一条命令完成 13 处机械编辑）
    ├── gen-docsapp.cjs        独立文档小程序生成器（产物 <module>/docsapp/）
    ├── lh-ui-deps.cjs         依赖闭包扫描器（含小程序绝对路径解析 + 剥注释）
    ├── gen-icons.cjs          图标库生成器（源 SVG → core/icons.ts）
    ├── check-icons.cjs        图标库自检（320 组合逐字节比对）
    ├── bootstrap-core-i18n.cjs 词典引导工具（宿主 i18n 段 → core/i18n，迁移期）
    └── rewrite-imports.cjs    import 路径重写器（迁移期）
```

## 自包含契约（机器守护）

- **零外部文件依赖**、**零 npm 依赖**：`check-lh-ui` 扫描整模块 import 闭包
  （含 .wxss @import、小程序绝对路径、剥注释），任何模块外引用即失败。
- `manifest.json` 的 `allowedExternalDeps` 恒为空数组；新增能力必须内聚进 `core/`。
- 令牌由壳 `app.wxss` @import 注入（`manifest.appStyles` 声明），否则
  组件 `var(--lh-*)` 失效。

## 嵌入新壳（3 步）

1. 把 `ui-docs/{components,docsui,core,styles,manifest.json}` 复制进工程根；
2. `app.json` 加分包 `{"root": "lh-ui/docsui", "pages": [...]}`（pages 见 manifest）
   + `app.wxss` `@import './lh-ui/styles/lh-tokens.wxss'`；
3. （可选）壳语言/主题/密度联动：写模块存储键 `lh_ui_{locale,theme,density}`
   再在进入文档库时调 `lhUiResync`（core/page）；或从分包页内直接
   `import { setLhUi* } from '/lh-ui/core/inject'`（**主包页不能 require 分包 JS**，
   主包侧走存储桥——见风默 `utils/lh-ui-bridge.ts` 范本）。

## 组件清单单真源

`manifest.json` 的 `components`（有序 `{name, group}`）+ `groupOrder` 是组件身份的
唯一真源。所有派生：

- `npm run gen:lh-ui` → `core/catalog.ts` + `docsui/routes.ts`（+ 宿主主包 catalog 副本）
- `docsui` 首页分组导航、宿主 `pages/docs` 缓冲页分区与计数 —— 运行时读 catalog
- `npm run gen:component -- <name> <group>` —— 新组件脚手架（组件四件套桩 +
  完整模式文档页骨架 + 文档数据桩 + manifest/app.json 注册 + 九语言词典插键 +
  自动重生成与校验），随后手写组件实现 / introMd / API 表 / 示例面板 / 九语言翻译
- `npm run check:lh-ui` —— 完整性矩阵，任何一处漂移即报错

## 脚本的双布局识别（lh-ui-paths.cjs）

同一份脚本在两种布局下原地运行：

- **wxapp 真源**：脚本在 `<wxapp>/ui-docs/scripts/`，模块在 `<wxapp>/ui-docs/`
- **风默宿主**：脚本在 `<fengmo>/scripts/`（sync 平铺副本），模块在 `<fengmo>/lh-ui/`

按 `manifest.json` 存在性自动探测；`mRel()` 把 manifest 里的 `lh-ui/...` 路径
（模块摆放身份）映射为当前布局的真实路径。

## 家族库关系与 83 组件墨韵化路线

本模块与 @lh-ui/wxapp 家族库（`src/` 103 组件，share/SCSS 生成样式、npm 发布）
是**两个独立产品**：家族库面向多端 API 对齐与 npm 分发；本模块是风默墨韵设计层
的"原生 UI 说明文档"。同名组件 API 对齐家族契约但按本端能力裁剪，差异逐条记录
在各 `<name>-doc.ts` 的 introMd 末尾。

**83 个家族组件的墨韵化路线**（API 对齐 + 墨韵视觉 + docsui 原生文档 + 九语言）：

- 已完成（23 个）：模块原有 20 + alert、slider、statistic
- 分批顺序建议（按使用频率与范式覆盖）：
  1. 布局与导航：layout/row/col、tabs、breadcrumb、pagination、steps、navbar、menu
  2. 反馈与浮层：message、loading、notification（命令式服务）、drawer、popover、
     tooltip、action-sheet
  3. 表单进阶：form、select、date-picker、cascader、input-number、rate、upload、
     autocomplete、tree-select
  4. 数据展示：table、list、descriptions、timeline、collapse、tree、carousel、
     watermark、result
  5. 工具类：affix、backtop、anchor、ellipsis、link、text、virtual-list、countdown
- 每个组件的标准工序：`gen:component` 脚手架 → 组件实现（墨韵令牌）→
  `<name>-doc.ts` 九语言 → 示例面板 → 词典插键（**两边同补**：模块 `core/i18n` +
  宿主 `i18n/*.ts`，check-lh-ui 的宿主段一致性校验守对齐）→ sync 双壳 →
  check:lh-ui + check:lh-ui-sync 全绿
