# Autocomplete オートコンプリート

入力に応じて候補を絞り込むサジェスト入力フィールド：フィルタリングは share core の純関数
（`filterSuggestions` が真源）を使用します。候補パネルは `lh-root-portal` が担い、
2 フレーム計測定位とページ内の透明マスクを組み合わせます。

<div class="sim-frame">
  <div class="lh-autocomplete">
    <input class="lh-autocomplete__inner" value="水墨" placeholder="キーワードを入力">
  </div>
  <div style="height: 8px;"></div>
  <div class="lh-autocomplete__dropdown" style="position: static; visibility: visible; max-width: 240px;">
    <div class="lh-autocomplete__option lh-autocomplete__option--selected">水墨風</div>
    <div class="lh-autocomplete__option">水墨丹青</div>
  </div>
</div>
<p class="sim-note">実機描画ではありません · 実際の表示は開発者ツールのプレビューを参照してください</p>

## 基本的な使い方

```xml
<lh-autocomplete
  model-value="{{value}}"
  options="{{options}}"
  placeholder="输入关键字"
  bind:change="onChange"
  bind:select="onSelect"
></lh-autocomplete>
```

```ts
Page({
  data: {
    value: '',
    options: [
      { label: '水墨风格', value: 'ink' },
      { label: '青绿山水', value: 'landscape' },
    ],
  },
  onChange(event: { detail?: { value?: string } }) {
    this.setData({ value: event.detail?.value ?? '' })
  },
  onSelect(event: { detail?: { value?: string | number } }) {
    console.log('选中提交值：', event.detail?.value)
  },
})
```

share の契約：`label` は表示および入力への書き戻し用文案、`value` は送信値です。選択後は
入力フィールドに label が書き戻され、`model-value` / `change` は value を送信し、`select` は
その両方を同時に持ちます。

## フィルタリングの口径

`case-sensitive` が無効のときは大文字・小文字を区別しません。`trim` が有効のときはフィルタリング前に
クエリ文字列の前後の空白を除去します（share `filterSuggestions` が真源）。空のクエリ文字列は
すべてのオプションを返します。

## フォーカス時の展開

`open-on-focus` が有効（デフォルト）のとき、フォーカスするだけで候補パネルが展開します。
無効にすると入力時にのみ展開します。

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| model-value | 現在の値（入力中はクエリ文字列、選択後はオプションの value） | string | `''` |
| options | オプション（label は表示と書き戻し、value は送信に使用、disabled 可能） | array | `[]` |
| case-sensitive | フィルタリングで大文字・小文字を区別 | boolean | `false` |
| trim | フィルタリング前にクエリ文字列を trim | boolean | `true` |
| placeholder | プレースホルダー | string | `''` |
| disabled | 無効化 | boolean | `false` |
| open-on-focus | フォーカスするだけで候補パネルを展開 | boolean | `true` |
| placement | ポップアップ方位 | string | `bottom` |

## Events

| イベント | 説明 | コールバック引数 |
| --- | --- | --- |
| update:model-value | 値の変化（入力ごとに発火、選択時は value を送信） | `{ value }` |
| change | 値の変化 | `{ value }` |
| select | 候補項目の選択 | `{ value, option }` |
| visible-change | パネルの表示・非表示 | `{ visible }` |

## プラットフォームメモ

- キーボードナビゲーション（上下のハイライト / Esc / Enter での選択）は非対応：MP の input に
  キーイベントがなく、オプションのクリックで選択されます
- ハイライトのジェスチャー追従は非対応、aria 属性も非対応（MP にアクセシビリティ属性のチャネルなし）
- `fetch-suggestions` 関数型 prop は非対応：フィルタリングは一律に options の静的リスト +
  share `filterSuggestions` で行います
- ページ内の透明マスク `__mask` および候補リストのスクロールコンテナ `__options` はビルド時の
  パッチです（uniapp では SFC のインラインスタイルに記述、AGENTS.md の红线 2 の登録を参照）
