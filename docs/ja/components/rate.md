# Rate 評価

スターレーティング：星単位で選択し、テキストと反映は share core の純関数を使用します。

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 12px;">
    <div class="lh-rate">
      <span class="lh-rate__star lh-rate__star--static lh-rate__star--full">★</span>
      <span class="lh-rate__star lh-rate__star--static lh-rate__star--full">★</span>
      <span class="lh-rate__star lh-rate__star--static lh-rate__star--full">★</span>
      <span class="lh-rate__star lh-rate__star--static">★</span>
      <span class="lh-rate__star lh-rate__star--static">★</span>
      <span class="lh-rate__score">3 点</span>
    </div>
    <div class="lh-rate" style="opacity: 0.5;">
      <span class="lh-rate__star lh-rate__star--static lh-rate__star--full">★</span>
      <span class="lh-rate__star lh-rate__star--static lh-rate__star--full">★</span>
      <span class="lh-rate__star lh-rate__star--static">★</span>
      <span class="lh-rate__star lh-rate__star--static">★</span>
      <span class="lh-rate__star lh-rate__star--static">★</span>
    </div>
  </div>
</div>
<p class="sim-note">実機描画ではありません · 実際の表示は開発者ツールのプレビューを参照してください</p>

## 基本的な使い方

```xml
<lh-rate model-value="{{score}}" max="{{5}}" bind:change="onChange"></lh-rate>
```

```ts
Page({
  data: { score: 3 },
  onChange(event: { detail?: { value?: number } }) {
    this.setData({ score: event.detail?.value ?? 0 })
  },
})
```

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| model-value | バインド値（星の数） | number | `0` |
| max | 最大星数 | number | `5` |
| allow-half | 半星（端末側では星単位の選択に降格、後述） | boolean | `false` |
| readonly | 読み取り専用 | boolean | `false` |
| disabled | 無効化 | boolean | `false` |
| character | カスタム文字 | string | `★` |
| show-score | スコアテキストを表示 | boolean | `false` |
| score-template | スコアのテンプレート（`{score}` プレースホルダー） | string | `{score}` |

## 端末側フォールバック

- `allow-half` の半星は端末側では星単位の選択に降格します：MP のタッチイベントでは信頼できるサブピクセルの判定ができないため、タップすると必ず星全体に決定されます（uniapp 端の MP 分岐と同じ降格です）。
