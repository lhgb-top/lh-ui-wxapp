# 平台能力与验证

微信小程序原生运行时的能力边界、组件库的适配策略，以及「单测通过 ≠ 小程序可用」的
真验证流程。

## 平台能力矩阵（P0 组件逐条结论）

| 组件 | 原生实现方式 | 降级 / 注意 |
| --- | --- | --- |
| button | `<button>` 内置标签 + 自定义样式 | 保留 open-type 微信开放能力，回调 `bind:opentypeevent` 透传 |
| icon | `<text class="lh-iconfont lh-iconfont--{name}">` + base64 字体 | 不支持 `<svg>`；iconfont 管线与 uniapp 同源 |
| input | `<input>` 内置标签（多行未开放） | v-model 对应 `bind:input` + `value` 受控；平台属性透传 |
| tag | `<view>` 纯样式 | 无平台差异 |
| checkbox / radio | 自绘 view（样式可控、与 vue3 视觉一致） | group 语义用组件内 `triggerEvent` 模拟 |
| switch | 自绘 view | 内置 `<switch>` 样式难统一，弃用 |
| dialog | 页面级 overlay + 自定义动画，`catchtouchmove` 拦截滚动穿透 | ESC 关闭不生效（无键盘） |
| config-provider | JS 模块单例 + 事件发射 | 无 provide/inject |
| message / loading | 挂载点组件 + 模块级 store 推送 | 页面各放一个 host；未挂载时开发期告警 |

M-w5 布局与基础组件的适配结论（已交付）：

| 组件 | 原生实现方式 | 降级 / 注意 |
| --- | --- | --- |
| divider | `<view>` 纯样式 | 默认插槽文案不可检测，文案用 `text` prop |
| space | `<view>` + gap 令牌 | 尺寸走 share 预设映射 |
| row / col | CSS Grid（`grid-column` 内联定位） | 响应式断点不开放（无 matchMedia）；gutter 暂缓 |
| layout 家族 | `<view>` 纯容器 | shared 隔离复用 lh-layout 净化产物；aside 宽度内联 |
| avatar | `<image mode>` | fit→mode 映射；失败回退链 图标→文字 |
| badge | `<view>` 纯样式 | offset 偏移暂缓 |
| card | `<view>` 纯样式 | 无 hover 语义，shadow=hover 渲染为 always |
| empty | `<view>` + iconfont | 无 svg 插画，iconfont 兜底 |
| image | `<image mode>` + lazy-load | 预览走 `wx.previewImage`（自绘 Viewer 依赖 teleport，不交付） |

## WXSS 白名单

小程序对样式有静默丢弃行为（不支持的写法不报错、直接失效），组件库用两道防线：

1. **构建期净化**：`build:styles` 把 share 样式源机械变换为合法 WXSS（见
   [端差异](/guide/differences) 的样式清单）。
2. **产物门禁**：`verify:wxss` 扫描全部生成产物（theme / iconfont / 组件 / 服务宿主），
   命中通配符、属性选择器、`:not()`、`:nth-*`、裸标签、`:hover`、`@media prefers-*`
   即构建失败；作 `prepublishOnly` 硬卡。

## 真验证（不可替代）

单测 / typecheck / 门禁通过只覆盖 JS 逻辑层与产物合法性，**视觉与交互必须真机链路**：

1. 微信开发者工具打开 `miniprogram/` 目录
2. 工具菜单「构建 npm」（本仓 demo 镜像已预置 `miniprogram_npm/`，构建后覆盖为一致形态）
3. 编译预览首页，逐组件进入 demo 页走查
4. 重点：明暗主题切换（config-provider 包装 `.dark` 级联）、弹层遮罩（dialog 滚动穿透）、
   命令式服务（message / loading 挂载点）

## 最低基础库与工程配置

- 组件库只用基础组件 API（`Component` / WXS / CSS 变量），无高阶基础库依赖；
  demo 工程开启 `lazyCodeLoading: requiredComponents` 按需注入。
- 使用方工程需支持 **npm 构建**与 **CSS 变量**（要求**基础库 ≥ 3.5.0**，与
  [安装](/guide/installation) 一致）。
