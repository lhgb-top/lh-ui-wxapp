# Slider スライダー

スライダー：タッチドラッグ + トラックタップで最寄りの端に寄せて配置。パーセンテージと塗りつぶしは share core の純関数を使用します。

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 22px;">
    <div class="lh-slider">
      <div class="lh-slider__track">
        <div class="lh-slider__bar" style="width: 40%;"></div>
        <div class="lh-slider__button-wrapper" style="left: 40%;"><div class="lh-slider__button"></div></div>
      </div>
    </div>
    <div class="lh-slider">
      <div class="lh-slider__track">
        <div class="lh-slider__bar" style="width: 75%;"></div>
        <div class="lh-slider__button-wrapper" style="left: 75%;"><div class="lh-slider__button"></div></div>
      </div>
      <div class="lh-slider__marks">
        <span class="lh-slider__mark">0</span>
        <span class="lh-slider__mark">50</span>
        <span class="lh-slider__mark">100</span>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">実機描画ではありません · 実際の表示は開発者ツールのプレビューを参照してください</p>

## 基本的な使い方

```xml
<lh-slider model-value="{{value}}" min="{{0}}" max="{{100}}" bind:change="onChange"></lh-slider>
```

```ts
Page({
  data: { value: 30 },
  onChange(event: { detail?: { value?: number } }) {
    this.setData({ value: event.detail?.value ?? 0 })
  },
})
```

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| model-value | バインド値 | number | `null` |
| min | 最小値 | number | `0` |
| max | 最大値 | number | `100` |
| step | ステップ | number | `1` |
| disabled | 無効化 | boolean | `false` |
| range | 範囲モード（端末側は未対応） | boolean | `false` |
| show-input | 入力フィールドを表示（端末側は未対応） | boolean | `false` |
| size | サイズ | string | `''` |
| marks | 目盛り | object | `null` |

## 端末側フォールバック

- ドラッグ中は `model-value` を書き戻さず、離した時に確定します（ローカルミラーがドラッグをホスト）
- トラックの計測は最初のインタラクション前に予熱します（非同期 SelectorQuery のキャッシュ）
- `range` / `show-input` / `marks` は端末側で未対応（MP に信頼できる dual ハンドルと入力フィールドの連携がないため）
