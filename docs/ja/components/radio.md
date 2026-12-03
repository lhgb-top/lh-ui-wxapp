# Radio ラジオボタン

選択ルール（share `isRadioChecked` が真源）：`model-value` が `Object.is` で該当項目の `value` と等しいものを選択します。

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 12px;">
    <label style="display: flex; align-items: center; gap: 8px;">
      <span class="lh-radio lh-radio--checked"><span class="lh-radio__box"></span></span>
      <span class="lh-radio__label" style="font-size: 14px;">オプション A（選択中）</span>
    </label>
    <label style="display: flex; align-items: center; gap: 8px;">
      <span class="lh-radio"><span class="lh-radio__box"></span></span>
      <span class="lh-radio__label" style="font-size: 14px;">オプション B</span>
    </label>
  </div>
</div>
<p class="sim-note">実機描画ではありません · 実際の表示は開発者ツールのプレビューを参照してください</p>

## 基本的な使い方

```xml
<lh-radio label="オプション A" value="a" model-value="{{current}}" bind:change="onChange"></lh-radio>
<lh-radio label="オプション B" value="b" model-value="{{current}}" bind:change="onChange"></lh-radio>
```

```ts
Page({
  data: { current: 'b' },
  onChange(event: { detail?: { value?: string } }) {
    this.setData({ current: event.detail?.value ?? '' })
  },
})
```

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| value | この項目の値 | any | — |
| label | ラベルテキスト | string | — |
| disabled | 無効化 | boolean | `false` |
| model-value | 現在の選択値 | any | — |
| type | セマンティックタイプ（クラス名修飾） | string | `primary` |

## Slots

| スロット | 説明 |
| --- | --- |
| default | ラベルテキストのフォールバック（label プロパティが優先、両方を指定した場合は label の後に連結） |

## Events

| イベント | 説明 | コールバック引数 |
| --- | --- | --- |
| bind:change | 項目を選択 | `{ value }` |
