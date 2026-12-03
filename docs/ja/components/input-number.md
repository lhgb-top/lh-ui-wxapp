# InputNumber 数値入力

数値入力：`+/-` コントロール + キーボード入力のドラフト。範囲制約とステップ進行は
share core の純関数を使用します。

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 16px;">
    <div class="lh-input-number">
      <span class="lh-input-number__decrease">−</span>
      <input class="lh-input-number__input" value="3">
      <span class="lh-input-number__increase">+</span>
    </div>
    <div class="lh-input-number" style="opacity: 0.5;">
      <span class="lh-input-number__decrease">−</span>
      <input class="lh-input-number__input" value="10" disabled>
      <span class="lh-input-number__increase">+</span>
    </div>
  </div>
</div>
<p class="sim-note">実機描画ではありません · 実際の表示は開発者ツールのプレビューを参照してください</p>

## 基本的な使い方

```xml
<lh-input-number model-value="{{count}}" min="{{1}}" max="{{10}}" step="{{1}}" bind:change="onChange"></lh-input-number>
```

```ts
Page({
  data: { count: 1 },
  onChange(event: { detail?: { value?: number } }) {
    this.setData({ count: event.detail?.value ?? 0 })
  },
})
```

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| model-value | バインド値 | number \| null | `null` |
| min | 最小値 | number | `-Infinity` |
| max | 最大値 | number | `Infinity` |
| step | ステップ | number | `1` |
| step-strictly | ステップの倍数のみ入力可能 | boolean | `false` |
| precision | 数値精度 | number | — |
| disabled | 無効化 | boolean | `false` |
| size | サイズ | string | `''` |
| controls | +/- コントロールを表示 | boolean | `true` |
| placeholder | プレースホルダー | string | `''` |

## プラットフォームメモ

- 入力ドラフトはフォーカスを外した時 / Enter キーで送信され、uniapp と同じ
  二段階送信となります
