# BackTop 返回頂部

一鍵返回頁面頂部。

<div class="sim-frame">
  <div style="position: relative; height: 80px; padding-top: 12px;">
    <span class="lh-backtop lh-backtop--visible" style="position: absolute; right: 40px; bottom: 40px;">
      <span class="lh-iconfont lh-iconfont--arrow-up"></span>
    </span>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

```xml
<lh-backtop scroll-top="{{scrollTop}}" visibility-height="200" bind:click="onBackTopTap"></lh-backtop>
```

```ts
Page({
  data: { scrollTop: 0 },
  onPageScroll(event) { this.setData({ scrollTop: event.scrollTop }) },
})
```

點選回頂：傳了 `target` 時拋出 `update:scrollTop(0)` 由使用者綁 scroll-view
的 `scroll-top`；未傳時 `wx.pageScrollTo` 兜底。顯隱過渡走階段類 + setTimeout
（無可靠 transitionend）。

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| target | 錨定 scroll-view 標記（傳了走事件契約） | string | — |
| scroll-top | 捲動高度注入（顯隱驅動） | number | `0` |
| visibility-height | 顯示閾值 | number | `200` |
| right | 距右距離 px | number | `40` |
| bottom | 距下距離 px | number | `40` |
| smooth | 平滑捲動 | boolean | `true` |

## Events

| 事件 | 說明 | 回呼參數 |
| --- | --- | --- |
| click | 點選返回頂部 | — |
| scrollend | 捲動停止後 150ms 防抖觸發 | `{ scrollTop }` |
| update:scrollTop | 回頂捲動契約（綁 scroll-top） | `{ value }` |

## Slots

| 插槽 | 說明 |
| --- | --- |
| default | 自訂內容（預設 iconfont 上箭頭） |
