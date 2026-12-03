# Select セレクト

ドロップダウン選択：トリガー（テキスト / クリア / 矢印）+ ポップアップ（`lh-root-portal` でホスト、2 フレーム計測定位）+ ページ内の透明オーバーレイ（外側タップで閉じる）。パネル内の選択肢は `scroll-view` でホストし、`filterable` の場合はパネル内にフィルター入力を含みます。

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 16px;">
    <div class="lh-select">
      <div class="lh-select__trigger">
        <span class="lh-select__value">オプション 1</span>
        <span class="lh-select__arrow">▾</span>
      </div>
    </div>
    <div class="lh-select">
      <div class="lh-select__trigger">
        <span class="lh-select__value lh-select__value--placeholder">選択してください</span>
        <span class="lh-select__arrow">▾</span>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">実機描画ではありません · 実際の表示は開発者ツールのプレビューを参照してください</p>

## 基本的な使い方

```xml
<lh-select model-value="{{value}}" options="{{options}}" bind:change="onChange"></lh-select>
```

```ts
Page({
  data: {
    value: '',
    options: [
      { label: 'オプション 1', value: '1' },
      { label: 'オプション 2', value: '2' },
    ],
  },
  onChange(event: { detail?: { value?: string } }) {
    this.setData({ value: event.detail?.value ?? '' })
  },
})
```

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| model-value | バインド値 | any | — |
| options | 選択肢（`{label, value, disabled?}`） | array | `[]` |
| size | サイズ | string | `''` |
| disabled | 無効化 | boolean | `false` |
| clearable | クリア可能 | boolean | `false` |
| placeholder | プレースホルダー | string | `''` |
| filterable | フィルター可能 | boolean | `false` |
| placement | ポップアップ方向 | string | `bottom` |

## 端末側フォールバック

- トランジションアニメーションは未対応（出入りの状態は visible の開閉で直接表現）
- キーボードナビゲーションは未対応（MP にキーボードイベントなし）
