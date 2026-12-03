# Affix 固釘

將頁面元素固定在可視範圍內。

<div class="sim-frame">
  <div style="padding-top: 12px;">
    <span class="lh-affix lh-affix--fixed" style="top: 0px; width: 180px; height: 32px;">
      <span style="display: inline-block; padding: 4px 12px; font-size: 13px; color: #fff; background: var(--lh-primary-color, #6a8eff); border-radius: 4px;">吸頂固釘</span>
    </span>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法（頁面級捲動）

```xml
<lh-affix offset-top="60" scroll-top="{{scrollTop}}" bind:change="onAffixChange">
  <view>吸顶固钉</view>
</lh-affix>
```

```ts
Page({
  data: { scrollTop: 0 },
  onPageScroll(event) { this.setData({ scrollTop: event.scrollTop }) },
})
```

`scrollTop` 由使用方注入（頁面捲動經 `onPageScroll`，scroll-view 經
`bindscroll` 的 `detail.scrollTop`）。佔位度量走 createSelectorQuery，
fixed 時量佔位、非 fixed 時量自身（避免回饋死鎖）。

## 吸底

```xml
<lh-affix offset-bottom="80" scroll-top="{{scrollTop}}"></lh-affix>
```

`offset-bottom > 0` 時走吸底判定（優先於 offset-top）。

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| offset-top | 距頂部偏移 | number | `0` |
| offset-bottom | 距底部偏移（>0 時吸底） | number | `0` |
| target | 捲動容器標記（端上不生效，僅對齊 API） | string | — |
| scroll-top | 捲動高度注入（驅動判定） | number | `0` |

## Events

| 事件 | 說明 | 回呼參數 |
| --- | --- | --- |
| change | 吸附狀態變化 | `{ fixed }` |

::: tip 端內降級
IntersectionObserver 最佳化路徑 MP 不支援，統一走 scroll 驅動度量；
`target`（H5 捲動容器選擇器）端上不生效。
:::
