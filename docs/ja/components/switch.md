# Switch スイッチ

自前描画のビュー形式（内蔵 `<switch>` のスタイルはクロスプラットフォームでの統一が難しいため、自前で描画して各端と視覚を統一しています）。

<div class="sim-frame">
  <div style="display: flex; gap: 16px; align-items: center;">
    <span class="lh-switch lh-switch--checked"><span class="lh-switch__core"></span></span>
    <span class="lh-switch"><span class="lh-switch__core"></span></span>
  </div>
</div>
<p class="sim-note">実機描画ではありません · 実際の表示は開発者ツールのプレビューを参照してください</p>

## 基本的な使い方

```xml
<lh-switch checked="{{checked}}" bind:change="onChange"></lh-switch>
```

```ts
Page({
  data: { checked: true },
  onChange(event: { detail?: { checked?: boolean } }) {
    this.setData({ checked: event.detail?.checked ?? false })
  },
})
```

## テキスト付き / ステータス

```xml
<lh-switch active-text="オン" inactive-text="オフ"></lh-switch>
<lh-switch loading></lh-switch>
<lh-switch disabled></lh-switch>
```

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| checked | 選択状態（受控） | boolean | `false` |
| disabled | 無効化 | boolean | `false` |
| loading | 読み込み中（タップ無効、回転アイコンを表示） | boolean | `false` |
| size | サイズ | string | グローバル設定または `medium` |
| active-text | オンの時のテキスト | string | — |
| inactive-text | オフの時のテキスト | string | — |

## Events

| イベント | 説明 | コールバック引数 |
| --- | --- | --- |
| bind:change | 切り替え | `{ checked }` |
