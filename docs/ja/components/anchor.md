# Anchor アンカー

ページ内の指定位置へジャンプします。

<div class="sim-frame">
  <div style="padding-top: 12px;" class="lh-anchor">
    <div class="lh-anchor__list">
      <div class="lh-anchor__item"><div class="lh-anchor__link lh-anchor__link--active">セクション 1</div></div>
      <div class="lh-anchor__item"><div class="lh-anchor__link" style="padding-left: 12px;">セクション 2</div></div>
    </div>
  </div>
</div>
<p class="sim-note">実機描画ではありません · 実際の表示は開発者ツールのプレビューを参照してください</p>

## 基本的な使い方

```xml
<lh-anchor items="{{items}}" scroll-top="{{scrollTop}}" offset="20"
  bind:change="onAnchorChange" bind:click="onAnchorClick"></lh-anchor>
<view id="section-1">区块一内容</view>
<view id="section-2">区块二内容</view>
```

```ts
Page({
  data: { scrollTop: 0, items: [{ id: 'section-1', title: '区块一' }] },
  onPageScroll(event) { this.setData({ scrollTop: event.scrollTop }) },
})
```

アンカーのクリック：`target` を渡した場合は `update:scrollIntoView` イベントが発火し、
使用側が scroll-view の `scroll-into-view` にバインドします。未渡時は
`wx.pageScrollTo({ selector })` でフォールバックします。
アンカーノードは使用側のページ内にあり、計測はページレベルの SelectorQuery で行います。

## ネスト

`items` は `children` のネストをサポートします（階層に応じて自動的にインデント）：

```ts
items: [{ id: 'a', title: 'A', children: [{ id: 'a1', title: 'A1' }] }]
```

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| items | アンカーリスト（`id` / `title` / `children`） | array | `[]` |
| target | アンカー先の scroll-view 識別子（渡すとイベント契約を使用） | string | — |
| scroll-top | スクロール量の注入 | number | `0` |
| offset | 上端のオフセット | number | `0` |
| direction | 並び方向 | string | `vertical` |
| smooth | スムーズスクロール（ページレベルのフォールバックで使用） | boolean | `true` |

## Events

| イベント | 説明 | コールバック引数 |
| --- | --- | --- |
| change | アクティブアンカーの変化 | `{ id }` |
| click | アンカーリンクのクリック | `{ id }` |
| update:scrollIntoView | スクロール位置決めの契約（scroll-into-view にバインド） | `{ id }` |
