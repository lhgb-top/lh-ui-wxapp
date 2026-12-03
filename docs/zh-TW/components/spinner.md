# Spinner 旋轉圖形

輕量旋轉載入指示器：view + border 圓環（小程序端無 SVG）。

<div class="sim-frame">
  <div style="display: flex; gap: 24px; align-items: center; padding-top: 12px;">
    <span class="lh-spinner lh-spinner--small" style="width: 16px; height: 16px;"></span>
    <span class="lh-spinner lh-spinner--medium" style="width: 24px; height: 24px;"></span>
    <span class="lh-spinner lh-spinner--large" style="width: 32px; height: 32px; color: #6a8eff;"></span>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

```xml
<lh-spinner></lh-spinner>
```

## 尺寸

```xml
<lh-spinner size="mini"></lh-spinner>
<lh-spinner size="small"></lh-spinner>
<lh-spinner size="medium"></lh-spinner>
<lh-spinner size="large"></lh-spinner>
<lh-spinner size="x-large"></lh-spinner>
```

## 顏色

```xml
<lh-spinner color="#6a8eff"></lh-spinner>
```

不傳 `color` 時跟隨文字色（`currentColor` 繼承），可與文字混排。

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| size | 尺寸（`mini` / `small` / `medium` / `large` / `x-large`） | string | `medium` |
| color | 顏色（空串跟隨文字色） | string | — |
