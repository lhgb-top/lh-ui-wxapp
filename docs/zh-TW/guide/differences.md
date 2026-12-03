# 與 vue3 / uniapp 的差異

lh-ui-wxapp 與 vue3 端（lh-ui-plus）、uniapp 端共享同一套契約真源（share 的
`core/<name>/types.ts`）與同一份 SCSS 樣式源，**API 命名、BEM 類名、令牌完全對齊**；
差異全部來自小程式原生執行時與 Vue 執行時的邊界。遷移元件時按本頁逐條對照。

## 元件模型

| 維度 | vue3 / uniapp | wxapp |
| --- | --- | --- |
| 渲染載體 | Vue 元件 / uni SFC | 原生 `Component` 建構式 + WXML/WXSS/WXS |
| 元件註冊 | 全域 / 局部 import | 頁面 json 的 `usingComponents` 顯式宣告（天生按需） |
| 模板語法 | Vue 模板 | WXML（`wx:if` / `wx:for`） |
| 複雜 class 計算 | computed | observers 算好放 data，或 WXS 內聯 |

## 資料與事件

- **沒有 v-model**：表單元件一律顯式受控——`value` 屬性傳入 + `bind:change` 事件回寫，
  由使用方持有狀態（見各元件範例的 `Page({ data })` 配套程式碼）。
- **事件命名與 vue3 對齊**：`bind:click`、`bind:change`、`bind:close` 等，元件內
  `triggerEvent` 發出，`detail` 攜帶回呼參數。
- **沒有 provide/inject**：全域配置（size / zIndex / locale / theme）走
  [ConfigProvider](/components/config-provider) 的 JS 模組單例（`setLhConfig` /
  `getLhConfig`），在 `app.ts` 啟動時設定一次。

## 樣式

- **WXSS 是 CSS 子集**：share 樣式源經建置期淨化——`:root`→`page`、暗色
  `[data-theme='dark']`→`page.dark`、H5-only 規則（`:hover` / `:focus` /
  `::placeholder` / `@media prefers-*`）直接刪除、邏輯屬性（margin-inline-start 等）
  等值替換為物理屬性、`:not()` 與萬用字元映射或剝離。淨化由 CI 門禁
  `verify:wxss` 硬卡。
- **px 直出**：與 uniapp 的 D-1 決策一致，不使用 rpx（需要 rpx 請自行換算）。
- **顏色一律 `var(--lh-*, fallback)`**：主題令牌由 `src/theme/index.wxss`
  （使用方 app.wxss `@import`）注入，暗色沿 `page.dark` 或 ConfigProvider
  包裝的 `.dark` 類級聯。
- **圖示是 iconfont 字體**（base64 內嵌），不是 svg——小程式不支援 `<svg>`。

## 行為差異點

- **全域配置的生效時機**：元件在計算 class 時讀取全域 size 兜底；已掛載實例在
  自身屬性變化時才重算。`app.ts` 啟動時一次性 `setLhConfig` 的用法沒有感知；
  執行中動態改全域配置、期望既有實例立即生效的場景，請觸發一次屬性更新或重建節點。
- **彈層類元件**（Dialog 等）的滾動穿透用 `catchtouchmove` 攔截；無 `position: fixed`
  父級連鎖問題，但 ESC 關閉等桌面互動不生效。
- **微信開放能力**：Button 透傳 `open-type`（getUserInfo / getPhoneNumber / share 等），
  回呼統一經 `bind:opentypeevent` 拿原始 detail——vue3 端不存在該屬性。
