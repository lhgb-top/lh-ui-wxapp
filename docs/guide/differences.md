# 与 vue3 / uniapp 的差异

lh-ui-wxapp 与 vue3 端（lh-ui-plus）、uniapp 端共享同一套契约真源（share 的
`core/<name>/types.ts`）与同一份 SCSS 样式源，**API 命名、BEM 类名、令牌完全对齐**；
差异全部来自小程序原生运行时与 Vue 运行时的边界。迁移组件时按本页逐条对照。

## 组件模型

| 维度 | vue3 / uniapp | wxapp |
| --- | --- | --- |
| 渲染载体 | Vue 组件 / uni SFC | 原生 `Component` 构造器 + WXML/WXSS/WXS |
| 组件注册 | 全局 / 局部 import | 页面 json 的 `usingComponents` 显式声明（天然按需） |
| 模板语法 | Vue 模板 | WXML（`wx:if` / `wx:for`） |
| 复杂 class 计算 | computed | observers 算好放 data，或 WXS 内联 |

## 数据与事件

- **没有 v-model**：表单组件一律显式受控——`value` 属性传入 + `bind:change` 事件回写，
  由使用方持有状态（见各组件示例的 `Page({ data })` 配套代码）。
- **事件命名与 vue3 对齐**：`bind:click`、`bind:change`、`bind:close` 等，组件内
  `triggerEvent` 发出，`detail` 携带回调参数。
- **没有 provide/inject**：全局配置（size / zIndex / locale / theme）走
  [ConfigProvider](/components/config-provider) 的 JS 模块单例（`setLhConfig` /
  `getLhConfig`），在 `app.ts` 启动时设置一次。

## 样式

- **WXSS 是 CSS 子集**：share 样式源经构建期净化——`:root`→`page`、暗色
  `[data-theme='dark']`→`page.dark`、H5-only 规则（`:hover` / `:focus` /
  `::placeholder` / `@media prefers-*`）直接删除、逻辑属性（margin-inline-start 等）
  等值替换为物理属性、`:not()` 与通配符映射或剥离。净化由 CI 门禁
  `verify:wxss` 硬卡。
- **px 直出**：与 uniapp 的 D-1 决策一致，不使用 rpx（需要 rpx 请自行换算）。
- **颜色一律 `var(--lh-*, fallback)`**：主题令牌由 `src/theme/index.wxss`
  （使用方 app.wxss `@import`）注入，暗色沿 `page.dark` 或 ConfigProvider
  包装的 `.dark` 类级联。
- **图标是 iconfont 字体**（base64 内嵌），不是 svg——小程序不支持 `<svg>`。

## 行为差异点

- **全局配置的生效时机**：组件在计算 class 时读取全局 size 兜底；已挂载实例在
  自身属性变化时才重算。`app.ts` 启动时一次性 `setLhConfig` 的用法没有感知；
  运行中动态改全局配置、期望存量实例立即生效的场景，请触发一次属性更新或重建节点。
- **弹层类组件**（Dialog 等）的滚动穿透用 `catchtouchmove` 拦截；无 `position: fixed`
  父级连锁问题，但 ESC 关闭等桌面交互不生效。
- **微信开放能力**：Button 透传 `open-type`（getUserInfo / getPhoneNumber / share 等），
  回调统一经 `bind:opentypeevent` 拿原始 detail——vue3 端不存在该属性。
