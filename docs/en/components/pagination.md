# Pagination

When there is too much data, pagination breaks it down into pages.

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
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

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

## Full features

```xml
<lh-pagination
  total="500"
  show-total
  show-size-changer
  show-jumper
  bind:size-change="onSizeChange"
></lh-pagination>
```

The page-size switching is carried by the built-in `picker` (selector mode); the
page-jump input uses an "edit draft + one-time submit on confirm/blur" flow.

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| total | Total number of items | number | `0` |
| page-size | Items per page | number | `10` |
| current | Current page (controlled; passed back via `bind:update:current`) | number | `1` |
| page-sizes | Selectable items-per-page values | number[] | `[10, 20, 30, 40]` |
| show-total | Show the total number of items | boolean | `false` |
| show-size-changer | Show the page-size switcher | boolean | `false` |
| show-jumper | Show the page-jump input | boolean | `false` |
| simple | Simple mode | boolean | `false` |
| disabled | Disabled | boolean | `false` |

## Events

| Event | Description | Callback |
| --- | --- | --- |
| update:current | Current page change | `{ value }` |
| change | Current page change | `{ current, pageSize }` |
| update:page-size | Items-per-page change | `{ value }` |
| size-change | Items-per-page change | `{ pageSize }` |
