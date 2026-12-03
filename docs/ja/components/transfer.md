# Transfer トランスファー

2 列のパネル（左側のソース / 右側のターゲット）それぞれに全選択のヘッダー +
検索 + `scroll-view` リストを備え、中央に双方向の移動ボタンがあります。
分区 / チェック / 全選択 / 移動 / フィルターはすべて share core の純関数を
利用します。チェックボックスは本倉庫の `lh-checkbox` を内包します。

<div class="sim-frame">
  <div class="lh-transfer" style="display: flex; gap: 12px; align-items: center;">
    <div class="lh-transfer-panel" style="flex: 1;">
      <div class="lh-transfer-panel__header">
        <span class="lh-transfer-panel__checkbox"></span>
        <span class="lh-transfer-panel__count">0 / 3</span>
        <span>ソースリスト</span>
      </div>
      <div class="lh-transfer-panel__body">
        <label style="display: flex; align-items: center; gap: 8px;">
          <span class="lh-checkbox"><span class="lh-checkbox__box"></span></span>
          <span class="lh-transfer-panel__item-label">オプション 1</span>
        </label>
        <label class="lh-transfer-panel__item lh-transfer-panel__item--disabled" style="display: flex; align-items: center; gap: 8px; opacity: 0.5;">
          <span class="lh-checkbox lh-checkbox--disabled"><span class="lh-checkbox__box"></span></span>
          <span class="lh-transfer-panel__item-label">オプション 2（無効）</span>
        </label>
        <label style="display: flex; align-items: center; gap: 8px;">
          <span class="lh-checkbox"><span class="lh-checkbox__box"></span></span>
          <span class="lh-transfer-panel__item-label">オプション 3</span>
        </label>
      </div>
    </div>
    <div class="lh-transfer__actions">
      <span class="lh-transfer__button">→</span>
      <span class="lh-transfer__button">←</span>
    </div>
    <div class="lh-transfer-panel" style="flex: 1;">
      <div class="lh-transfer-panel__header">
        <span class="lh-transfer-panel__checkbox"></span>
        <span class="lh-transfer-panel__count">1 / 3</span>
        <span>ターゲットリスト</span>
      </div>
      <div class="lh-transfer-panel__body">
        <label style="display: flex; align-items: center; gap: 8px;">
          <span class="lh-checkbox lh-checkbox--checked"><span class="lh-checkbox__box"></span></span>
          <span class="lh-transfer-panel__item-label">オプション 4</span>
        </label>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">実機描画ではありません · 実際の表示は開発者ツールのプレビューを参照してください</p>

## 基本的な使い方

```xml
<lh-transfer data="{{data}}" model-value="{{value}}" bind:change="onChange"></lh-transfer>
```

```ts
Page({
  data: {
    value: [] as Array<string | number>,
    data: [{ key: '1', label: '候補 1' }, { key: '2', label: '候補 2' }],
  },
  onChange(event: { detail?: { value?: Array<string | number> } }) {
    this.setData({ value: event.detail?.value ?? [] })
  },
})
```

`model-value` は左側（ソース）のキーのリストで、移動後に
`update:model-value` / `change` 経由で書き戻されます。

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| data | 全量データ（`{key, label, disabled?}`） | array | `[]` |
| model-value | 左側（ソース）のキーのリスト（制御） | array | `[]` |
| disabled | 無効 | boolean | `false` |

## Events

| イベント | 説明 | コールバック引数 |
| --- | --- | --- |
| update:model-value | ソースのキーリストの変化 | `{ value }` |
| change | 移動の完了 | `{ value, direction }` |

## プラットフォームメモ

- キーボードナビゲーションは接入しません
- パネルのタイトルは share locales（`transfer.sourceTitle` /
  `transfer.targetTitle`）を利用し、`<lh-config-provider locale="en-US">` または
  `setLhConfig({ locale })` で切り替わります。言語が未ヒットの場合は中国語に
  フォールバックします。プレースホルダー / 空状態の文案は固定の中国語です
- 全選択チェックボックスの中間状態：`lh-checkbox` の `indeterminate` 属性が
  受け持ちます（some 状態で `--indeterminate` の中間状態スタイルをレンダリング）
