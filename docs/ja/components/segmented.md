# Segmented セグメント選択

単一選択のセグメント: オプションの正規化と選択判定は share core の純関数を使用します。

<div class="sim-frame">
  <div class="lh-segmented">
    <span class="lh-segmented__option lh-segmented__option--checked">日</span>
    <span class="lh-segmented__option">週</span>
    <span class="lh-segmented__option">月</span>
    <span class="lh-segmented__option">年</span>
  </div>
</div>
<p class="sim-note">実機描画ではありません · 実際の表示は開発者ツールのプレビューを参照してください</p>

## 基本的な使い方

```xml
<lh-segmented
  model-value="{{seg}}"
  options="{{[{label:'A',value:'a'},{label:'B',value:'b'}]}}"
  bind:change="onChange"
></lh-segmented>
```

```ts
Page({
  data: { seg: 'b' },
  onChange(event: { detail?: { value?: string } }) {
    this.setData({ seg: event.detail?.value ?? '' })
  },
})
```

## Props

| Prop | 説明 | Type | Default |
| --- | --- | --- | --- |
| model-value | バインド値 | string \| number | — |
| options | オプション（`{label, value, disabled?}`） | array | `[]` |
| disabled | 無効化 | boolean | `false` |
| size | サイズ | string | `''` |
