# Breadcrumb 麵包屑

顯示當前頁面的路徑，快速返回之前的任意層級。

<div class="sim-frame">
  <div style="padding-top: 12px;" class="lh-breadcrumb">
    <div class="lh-breadcrumb__list">
      <div class="lh-breadcrumb__item lh-breadcrumb__item--link"><span class="lh-breadcrumb__link">首頁</span><span class="lh-breadcrumb__separator">/</span></div>
      <div class="lh-breadcrumb__item lh-breadcrumb__item--link"><span class="lh-breadcrumb__link">元件</span><span class="lh-breadcrumb__separator">/</span></div>
      <div class="lh-breadcrumb__item lh-breadcrumb__item--last"><span class="lh-breadcrumb__text">麵包屑</span></div>
    </div>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

```xml
<lh-breadcrumb separator="/">
  <lh-breadcrumb-item to="/pages/index/index">首页</lh-breadcrumb-item>
  <lh-breadcrumb-item to="/pages/tabs/tabs">组件</lh-breadcrumb-item>
  <lh-breadcrumb-item>面包屑</lh-breadcrumb-item>
</lh-breadcrumb>
```

`to` 非空且非末項時渲染為可點選連結，點選走 `wx.navigateTo`。

## 摺疊

`max-items` 控制最大展示項數（超出時摺疊中間項並顯示省略號按鈕，點選展開）：

```xml
<lh-breadcrumb max-items="4">
  <lh-breadcrumb-item>一级</lh-breadcrumb-item>
  ...
  <lh-breadcrumb-item>六级（当前）</lh-breadcrumb-item>
</lh-breadcrumb>
```

## Breadcrumb.props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| separator | 分隔符 | string | `/` |
| max-items | 最大展示項數（`< 2` 不摺疊） | number | `0` |

## Breadcrumb-item.props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| to | 跳轉頁面路徑（`/` 開頭；非末項渲染為連結） | string | — |

## Breadcrumb-item.slots

| 插槽 | 說明 |
| --- | --- |
| default | 項內容 |
