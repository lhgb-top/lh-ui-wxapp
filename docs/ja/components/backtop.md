# BackTop 上に戻る

ワンタップでページ先頭に戻ります。

<div class="sim-frame">
  <div style="position: relative; height: 80px; padding-top: 12px;">
    <span class="lh-backtop lh-backtop--visible" style="position: absolute; right: 40px; bottom: 40px;">
      <span class="lh-iconfont lh-iconfont--arrow-up"></span>
    </span>
  </div>
</div>
<p class="sim-note">実機描画ではありません · 実際の表示は開発者ツールのプレビューを参照してください</p>

## 基本的な使い方

```xml
<lh-backtop scroll-top="{{scrollTop}}" visibility-height="200" bind:click="onBackTopTap"></lh-backtop>
```

```ts
Page({
  data: { scrollTop: 0 },
  onPageScroll(event) { this.setData({ scrollTop: event.scrollTop }) },
})
```

先頭に戻るクリック：`target` を渡した場合は `update:scrollTop(0)` が発火し、使用側が
scroll-view の `scroll-top` にバインドします。未渡時は `wx.pageScrollTo` でフォールバックします。
表示・非表示のトランジションは段階クラス + setTimeout で行います
（信頼できる transitionend がないため）。

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| target | 先頭戻し先の scroll-view 識別子（渡すとイベント契約を使用） | string | — |
| scroll-top | スクロール量の注入（表示・非表示を駆動） | number | `0` |
| visibility-height | 表示のしきい値 | number | `200` |
| right | 右端からの距離 px | number | `40` |
| bottom | 下端からの距離 px | number | `40` |
| smooth | スムーズスクロール | boolean | `true` |

## Events

| イベント | 説明 | コールバック引数 |
| --- | --- | --- |
| click | 先頭に戻るのクリック | — |
| scrollend | スクロール停止後に 150ms のデバウンスで発火 | `{ scrollTop }` |
| update:scrollTop | 先頭戻しスクロールの契約（scroll-top にバインド） | `{ value }` |

## Slots

| スロット | 説明 |
| --- | --- |
| default | カスタム内容（デフォルトは iconfont の上矢印） |
