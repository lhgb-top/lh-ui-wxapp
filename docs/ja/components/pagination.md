# Pagination ページネーション

データ量が多すぎる場合は、ページネーションでデータを分割します。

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
<p class="sim-note">実機描画ではありません · 実際の表示は開発者ツールのプレビューを参照してください</p>

## 基本的な使い方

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

## フル機能

```xml
<lh-pagination
  total="500"
  show-total
  show-size-changer
  show-jumper
  bind:size-change="onSizeChange"
></lh-pagination>
```

件数切り替えは内蔵の `picker`（selector モード）が受け持ち、ページジャンプ入力は
「下書き編集 + confirm/blur で一括送信」です。

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| total | 総件数 | number | `0` |
| page-size | 1 ページあたりの件数 | number | `10` |
| current | 現在のページ（制御、`bind:update:current` で回伝） | number | `1` |
| page-sizes | 選択可能な 1 ページあたりの件数 | number[] | `[10, 20, 30, 40]` |
| show-total | 総件数を表示 | boolean | `false` |
| show-size-changer | 件数切り替えを表示 | boolean | `false` |
| show-jumper | ページジャンプ入力を表示 | boolean | `false` |
| simple | シンプルモード | boolean | `false` |
| disabled | 無効化 | boolean | `false` |

## Events

| イベント | 説明 | コールバック引数 |
| --- | --- | --- |
| update:current | 現在のページの変化 | `{ value }` |
| change | 現在のページの変化 | `{ current, pageSize }` |
| update:page-size | 1 ページあたりの件数の変化 | `{ value }` |
| size-change | 1 ページあたりの件数の変化 | `{ pageSize }` |
