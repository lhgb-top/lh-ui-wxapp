# Skeleton 骨架屏

在資料就緒前展示佔位圖形（文字行 / 頭像 / 自訂區塊），就緒後切換為真實內容。

<div class="sim-frame">
  <div style="display: flex; gap: 16px; padding-top: 12px;" class="lh-skeleton">
    <div class="lh-skeleton-item lh-skeleton-item--circle lh-skeleton__avatar"></div>
    <div class="lh-skeleton__content" style="flex: 1;">
      <div class="lh-skeleton-item lh-skeleton-item--text" style="width: 100%;"></div>
      <div class="lh-skeleton-item lh-skeleton-item--text" style="width: 100%;"></div>
      <div class="lh-skeleton-item lh-skeleton-item--text" style="width: 60%;"></div>
    </div>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

```xml
<lh-skeleton loading="{{loading}}" rows="3"></lh-skeleton>
```

`loading` 為 `false` 時渲染預設插槽（真實內容）：

```xml
<lh-skeleton loading="{{loading}}" rows="3">
  <view>真实内容</view>
</lh-skeleton>
```

## 頭像佔位與動畫

```xml
<lh-skeleton loading="{{loading}}" rows="4" avatar></lh-skeleton>
<lh-skeleton loading="{{loading}}" rows="2" animated="{{false}}"></lh-skeleton>
```

## 獨立佔位塊

`lh-skeleton-item` 可脫離容器按需拼裝（寬度/高度自行內聯）：

```xml
<lh-skeleton-item variant="rect" style="width: 120px; height: 64px;"></lh-skeleton-item>
<lh-skeleton-item variant="circle" style="width: 48px; height: 48px;"></lh-skeleton-item>
<lh-skeleton-item variant="text" style="width: 160px;"></lh-skeleton-item>
```

## Skeleton.props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| loading | 是否展示骨架（false 渲染預設插槽） | boolean | `true` |
| rows | 文字行數（末行自動縮短為 60%） | number | `3` |
| avatar | 展示頭像佔位 | boolean | `false` |
| animated | 開啟 shimmer 動畫 | boolean | `true` |

## Skeleton-item.props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| variant | 佔位塊形狀（`text` / `rect` / `circle`） | string | `text` |
| animated | 開啟 shimmer 動畫 | boolean | `true` |
