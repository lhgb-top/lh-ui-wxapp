# 安装

## 前置条件

- 微信开发者工具（建议稳定版）
- 小程序基础库 ≥ 3.5.0

## npm 安装

在小程序工程根目录（`project.config.json` 所在目录）安装：

```bash
npm i @lh-ui/wxapp @lh-ui/share
```

然后在微信开发者工具菜单：**工具 → 构建 npm**，生成 `miniprogram_npm/`。

## 引入主题与图标

在 `app.wxss` 引入令牌与 iconfont。**注意端机制差异**：WXSS `@import` 不做 npm 包名解析（包名 → `miniprogram_npm` 的映射只用于 `usingComponents` 的 js/json），wxss 必须用相对路径；而 `app.wxss` 与 `miniprogram_npm` 同处 miniprogramRoot，故统一写作 `./miniprogram_npm/...`：

```css
@import './miniprogram_npm/@lh-ui/wxapp/dist/theme/index.wxss';
@import './miniprogram_npm/@lh-ui/wxapp/dist/icon/iconfont.wxss';
```

> 组件依赖的 `@lh-ui/share` 运行时以 cjs 形式经同一轮构建 npm 解析，无需手工引入。

## 按需引入组件

在页面或组件的 `.json` 里声明 `usingComponents`（天然按需，不计入未使用页面的包体）：

```json
{
 "usingComponents": {
   "lh-button": "@lh-ui/wxapp/dist/components/lh-button/lh-button"
 }
}
```

## 全局配置（可选）

在 `app.ts` 设置全局尺寸 / 主题 / 语言（与各端 ConfigProvider 对齐）：

```ts
import { setLhConfig } from '@lh-ui/wxapp'

App({
  onLaunch() {
    setLhConfig({ size: 'medium' })
  },
})
```
