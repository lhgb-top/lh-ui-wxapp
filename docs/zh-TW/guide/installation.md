# 安裝

## 前置條件

- 微信開發者工具（建議穩定版）
- 小程式基礎庫 ≥ 3.5.0

## npm 安裝

在小程式工程根目錄（`project.config.json` 所在目錄）安裝：

```bash
npm i @lh-ui/wxapp @lh-ui/share
```

然後在微信開發者工具選單：**工具 → 建置 npm**，產生 `miniprogram_npm/`。

## 引入主題與圖示

在 `app.wxss` 引入令牌與 iconfont。**注意端機制差異**：WXSS `@import` 不做 npm 套件名稱解析（套件名稱 → `miniprogram_npm` 的映射僅用於 `usingComponents` 的 js/json），wxss 必須使用相對路徑；而 `app.wxss` 與 `miniprogram_npm` 同處 miniprogramRoot，故統一寫作 `./miniprogram_npm/...`：

```css
@import './miniprogram_npm/@lh-ui/wxapp/dist/theme/index.wxss';
@import './miniprogram_npm/@lh-ui/wxapp/dist/icon/iconfont.wxss';
```

> 元件依賴的 `@lh-ui/share` 執行時以 cjs 形式經同一輪建置 npm 解析，無需手動引入。

## 按需引入元件

在頁面或元件的 `.json` 裡宣告 `usingComponents`（天生按需，不計入未使用頁面的包體）：

```json
{
 "usingComponents": {
   "lh-button": "@lh-ui/wxapp/dist/components/lh-button/lh-button"
 }
}
```

## 全域配置（可選）

在 `app.ts` 設定全域尺寸 / 主題 / 語言（與各端 ConfigProvider 對齊）：

```ts
import { setLhConfig } from '@lh-ui/wxapp'

App({
  onLaunch() {
    setLhConfig({ size: 'medium' })
  },
})
```
