# Affix 固定

ページ内の要素を表示領域の範囲内に固定します。

<div class="sim-frame">
  <div style="padding-top: 12px;">
    <span class="lh-affix lh-affix--fixed" style="top: 0px; width: 180px; height: 32px;">
      <span style="display: inline-block; padding: 4px 12px; font-size: 13px; color: #fff; background: var(--lh-primary-color, #6a8eff); border-radius: 4px;">上部に固定</span>
    </span>
  </div>
</div>
<p class="sim-note">実機描画ではありません · 実際の表示は開発者ツールのプレビューを参照してください</p>

## 基本的な使い方（ページレベルのスクロール）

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

`scrollTop` は使用側から注入します（ページスクロールは `onPageScroll` 経由、scroll-view は
`bindscroll` の `detail.scrollTop` 経由）。プレースホルダーの計測は createSelectorQuery で行い、
fixed のときはプレースホルダーを、そうでないときは自身を計測します（フィードバックのデッドロックを回避）。

## 下部への固定

```xml
<lh-affix offset-bottom="80" scroll-top="{{scrollTop}}"></lh-affix>
```

`offset-bottom > 0` のときは下部への固定判定が優先されます（offset-top より優先）。

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| offset-top | 上端からのオフセット | number | `0` |
| offset-bottom | 下端からのオフセット（>0 で下部に固定） | number | `0` |
| target | スクロールコンテナの識別子（端末では機能せず、API 整合のためのみ） | string | — |
| scroll-top | スクロール量の注入（判定を駆動） | number | `0` |

## Events

| イベント | 説明 | コールバック引数 |
| --- | --- | --- |
| change | 固定状態の変化 | `{ fixed }` |

::: tip プラットフォームメモ
IntersectionObserver を使った最適化パスは MP でサポートされていないため、一律にスクロール駆動の計測に
なります。`target`（H5 のスクロールコンテナセレクター）は端末では機能しません。
:::
