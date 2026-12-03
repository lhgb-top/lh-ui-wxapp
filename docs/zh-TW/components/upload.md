# Upload 上傳

檔案上傳：點選觸發區拉起原生選擇（`wx.chooseMedia` 存在性守衛，舊基礎庫
回退 `chooseImage` / `chooseVideo`），檔案列表自繪（名稱 / 大小 / 進度條 /
狀態 / 移除）。accept 歸一、大小 / 數量 / 類型驗證全部走 share core
純函式。

<div class="sim-frame">
  <div class="lh-upload">
    <div class="lh-upload__trigger">
      <span class="lh-button lh-button--primary lh-button--medium">點擊上傳</span>
      <div class="lh-upload__hint">只能上傳 image/* 檔案，且不超過 5MB</div>
    </div>
    <div class="lh-upload__list">
      <div class="lh-upload__file lh-upload__file--success">
        <span class="lh-upload__file-name">示例圖片.png</span>
        <span class="lh-upload__file-size">128KB</span>
        <span class="lh-upload__file-remove">×</span>
      </div>
      <div class="lh-upload__file">
        <span class="lh-upload__file-name">正在上傳.mp4</span>
        <div class="lh-upload__progress">
          <div class="lh-upload__progress-bar" style="width: 62%;"></div>
        </div>
        <span class="lh-upload__file-remove">×</span>
      </div>
      <div class="lh-upload__file lh-upload__file--fail">
        <span class="lh-upload__file-name">超大檔案.mov</span>
        <span class="lh-upload__file-error">檔案超過大小限制</span>
        <span class="lh-upload__file-remove">×</span>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

```xml
<lh-upload accept="{{['image/*']}}" multiple="{{true}}" max-count="{{3}}" bind:change="onChange"></lh-upload>
```

```ts
Page({
  onChange(event: { detail?: { files?: unknown[] } }) {
    console.log('files', event.detail?.files)
  },
})
```

`action` 非空時內建 `wx.uploadFile`（multipart，進度由
`onProgressUpdate` 驅動）；為空時只 `change` 交使用方自行上傳。

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| multiple | 多選 | boolean | `false` |
| disabled | 停用 | boolean | `false` |
| accept | 接受類型（`.png` / `image/*` / `image/png`） | array | `[]` |
| max-size | 大小上限（位元組） | number | `5242880` |
| max-count | 數量上限（0 不限） | number | `0` |
| action | 上傳位址（空則由使用方自行上傳） | string | `''` |
| name | 檔案表單欄位名 | string | `file` |
| header | 額外請求標頭 | object | `null` |
| form-data | 額外表單欄位 | object | `null` |

## Events

| 事件 | 說明 | 回呼參數 |
| --- | --- | --- |
| change | 檔案列表變化 | `{ files }` |
| success | 單個檔案上傳成功 | `{ file }` |
| error | 單個檔案上傳失敗 | `{ file, reason }` |
| remove | 移除檔案 | `{ uid }` |

## 端內降級

- `drag` 拖放不接入（MP 無 HTML5 拖放）；uniapp 端的 `request` 函式 prop
  無法跨 properties 傳遞（WXML 資料繫結只支援簡單資料），改為 `action` /
  `name` / `header` / `form-data` 宣告式 props 驅動內建上傳
- 域名白名單：`action` 目標域名須在微信公眾平台「伺服器域名」的
  uploadFile 合法域名裡登記，否則真機請求會被攔截；非媒體 accept 規則
  對應到最近媒體類型後由 share `isFileRejected` 兜底拒絕；文案固定中文
