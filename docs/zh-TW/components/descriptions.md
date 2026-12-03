# Descriptions 描述列表

以表格版面配置成組展示唯讀資訊：標籤 + 內容，支援多列與列跨度。

<div class="sim-frame">
  <div style="padding-top: 12px;" class="lh-descriptions">
    <div class="lh-descriptions__header">帳號資訊</div>
    <div class="lh-descriptions__body">
      <div class="lh-descriptions__row" style="display: flex;">
        <div class="lh-descriptions__label" style="flex: 0 0 16.6667%;">使用者名稱</div>
        <div class="lh-descriptions__content" style="flex: 0 0 16.6667%;">lhgb</div>
        <div class="lh-descriptions__label" style="flex: 0 0 16.6667%;">角色</div>
        <div class="lh-descriptions__content" style="flex: 0 0 16.6667%;">維護者</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

```xml
<lh-descriptions
  title="账号信息"
  items="{{items}}"
></lh-descriptions>
```

```ts
Page({
  data: {
    items: [
      { label: '用户名', value: 'lhgb' },
      { label: '角色', value: '维护者' },
      { label: '仓库', value: 'lh-ui-wxapp', span: 2 },
    ],
  },
})
```

## 帶邊框

```xml
<lh-descriptions title="带边框" column="2" border items="{{items}}"></lh-descriptions>
```

條目按 `span` 歸一化換行（預設 1，超列寬鉗制），最後一行不滿時自動補位。

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| title | 標題 | string | — |
| column | 每行列數 | number | `3` |
| border | 展示邊框 | boolean | `false` |
| items | 條目列表（`label` / `value` / `span`） | array | `[]` |

## Items 欄位

| 欄位 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| label | 條目標籤 | string | — |
| value | 條目內容 | string / number | — |
| span | 佔據列數（預設 1，超出 column 鉗制） | number | — |
