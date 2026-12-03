# Pagination 分頁

當資料量過多時，使用分頁分解資料。

<div class="sim-frame">
  <div style="padding-top: 12px;" class="lh-pagination lh-pagination--full">
    <view class="lh-pagination__btn lh-pagination__btn--prev"><text>‹</text></view>
    <view class="lh-pagination__pages">
      <view class="lh-pagination__btn lh-pagination__page">1</view>
      <view class="lh-pagination__btn lh-pagination__page lh-pagination__page--active">2</view>
      <view class="lh-pagination__btn lh-pagination__page">3</view>
      <span class="lh-pagination__ellipsis">•••</span>
      <view class="lh-pagination__btn lh-pagination__page">10</view>
    </view>
    <view class="lh-pagination__btn lh-pagination__btn--next"><text>›</text></view>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

```xml
<lh-pagination
  total="100"
  current="{{current}}"
  bind:update:current="onPageChange"
  bind:change="onPageChange"
></lh-pagination>
```

```ts
Page({
  data: { current: 3 },
  onPageChange(event) { this.setData({ current: event.detail.current }) },
})
```

## 完整功能

```xml
<lh-pagination
  total="500"
  show-total
  show-size-changer
  show-jumper
  bind:size-change="onSizeChange"
></lh-pagination>
```

條數切換由內建 `picker`（selector 模式）承載；跳頁輸入「編輯草稿 + confirm/blur 一次性提交」。

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| total | 總條數 | number | `0` |
| page-size | 每頁條數 | number | `10` |
| current | 目前頁（受控，`bind:update:current` 回傳） | number | `1` |
| page-sizes | 可選每頁條數 | number[] | `[10, 20, 30, 40]` |
| show-total | 展示總條數 | boolean | `false` |
| show-size-changer | 展示條數切換 | boolean | `false` |
| show-jumper | 展示跳頁輸入 | boolean | `false` |
| simple | 簡潔模式 | boolean | `false` |
| disabled | 停用 | boolean | `false` |

## Events

| 事件 | 說明 | 回呼參數 |
| --- | --- | --- |
| update:current | 目前頁變化 | `{ value }` |
| change | 目前頁變化 | `{ current, pageSize }` |
| update:page-size | 每頁條數變化 | `{ value }` |
| size-change | 每頁條數變化 | `{ pageSize }` |
