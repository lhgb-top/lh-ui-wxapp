# Table テーブル

MP 形態（uniapp の MP ブランチと整合）：外側の `scroll-view`（scroll-x）で
テーブル全体を横向きにスクロール → 内側の固定幅 view → ヘッダー + ボディの
`scroll-view`（scroll-y）。多段ヘッダーと仮想スクロールはすべて share core の
純関数を利用します。

<div class="sim-frame">
  <div class="lh-table lh-table--border">
    <div class="lh-table__header">
      <div class="lh-table__header-row">
        <span class="lh-table__cell" style="flex: 1;">氏名</span>
        <span class="lh-table__cell" style="flex: 1;">都市</span>
        <span class="lh-table__cell lh-table__cell--center" style="flex: 1;">年齢</span>
      </div>
    </div>
    <div class="lh-table__body">
      <div class="lh-table__row">
        <span class="lh-table__cell" style="flex: 1;">張三</span>
        <span class="lh-table__cell" style="flex: 1;">北京</span>
        <span class="lh-table__cell lh-table__cell--center" style="flex: 1;">28</span>
      </div>
      <div class="lh-table__row lh-table__row--even">
        <span class="lh-table__cell" style="flex: 1;">李四</span>
        <span class="lh-table__cell" style="flex: 1;">上海</span>
        <span class="lh-table__cell lh-table__cell--center" style="flex: 1;">32</span>
      </div>
      <div class="lh-table__row">
        <span class="lh-table__cell" style="flex: 1;">王五</span>
        <span class="lh-table__cell" style="flex: 1;">深圳</span>
        <span class="lh-table__cell lh-table__cell--center" style="flex: 1;">25</span>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">実機描画ではありません · 実際の表示は開発者ツールのプレビューを参照してください</p>

## 基本的な使い方

```xml
<lh-table data="{{data}}" columns="{{columns}}" stripe="{{true}}" border="{{true}}"></lh-table>
```

```ts
Page({
  data: {
    columns: [
      { prop: 'name', label: '名称', width: 120 },
      {
        prop: 'info',
        label: '情報グループ',
        children: [
          { prop: 'age', label: '年齢', width: 100, sortable: true },
          { prop: 'city', label: '都市', width: 140 },
        ],
      },
    ],
    data: [{ id: 1, name: '張三', age: 30, city: '北京' }],
  },
})
```

`columns.children` を設定すると多段ヘッダーが得られます（無限にネスト可能、
ヘッダーは階層ごとに行を分けて grid で配置）。`sortable` の列はヘッダーの
タップでソートします（なし → asc → desc → なしでループ）。`filters` の列は
フィルターのトリガーを表示します（下書き → 確定の 2 ステップで送信）。

## 仮想スクロール

```xml
<lh-table data="{{data}}" columns="{{columns}}" height="{{240}}"></lh-table>
```

`height` を設定すると仮想スクロールが有効になります（ボディは phantom で
総高さを確保 + window を translateY、固定行高 `row-height`、share の
`computeRange` でウィンドウ計算）。数百から数千行に適しています。

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| data | 行データ | array | `[]` |
| columns | 列の設定（`{prop, label, width?, align?, fixed?, sortable?, children?, filters?}`） | array | `[]` |
| height | ボディの高さ（設定すると仮想スクロールが有効になります。数値は px、文字列は CSS の長さです。properties では `type: null` の任意型として宣言され、数値 / 文字列のどちらでも渡せます） | number \| string | `null` |
| max-height | 非仮想モードでの最大高さ（口径は上記と同じ） | number \| string | `null` |
| row-height | 仮想スクロールの行高 | number | `48` |
| stripe | ストライプ（テンプレートがインデックスに応じて `--even` クラスを補います） | boolean | `false` |
| border | セルのボーダー | boolean | `false` |
| size | サイズ `small` / `default` / `large` | string | `default` |
| row-key | 行キーのフィールド名 | string | `id` |
| default-sort-prop | デフォルトのソート列 | string | `''` |
| default-sort-order | デフォルトのソート方向 | string | — |
| default-filtered-values | デフォルトのフィルター状態（キーは列の prop） | object | `{}` |
| filtered-values | 制御されたフィルター状態（非 null で制御が有効） | object | `null` |

## Events

| イベント | 説明 | コールバック引数 |
| --- | --- | --- |
| sort-change | ソートの変化 | `{ prop, order }` |
| filter-change | フィルターの変化 | `{ prop, values }` |
| update:filtered-values | フィルター状態の変化 | `{ value }` |
| row-click | 行のタップ | `{ row }` |

## プラットフォームメモ

- 固定列の sticky は削除されます（`fixed` 修飾クラスは出力されますが、インラインの
  オフセットは端上で信頼できず、uniapp MP ブランチと同一口径）。列幅のドラッグ
  （resizable）とキーボードステップは接入しません
- `sorter` / `formatter` / `filterMethod` は関数で、properties を跨いで渡せないため
  接入しません（ソートは share のデフォルト比較、フィルターは prop の完全一致で
  フォールバック）
- 制御された `filtered-values` は非 null オブジェクトを渡すと制御が有効になります
  （フィルターは `update:filtered-values` のみ発火、書き戻し後のビューは observer
  で駆動）。それ以外は `default-filtered-values` で内部状態を初期化します。
  `slot` のカスタムセルは接入しません（セルの文案は `getCellValue` 経由）。
  横向きスクロールはすべての葉列が px に換算可能である必要があります
  （幅なし / パーセント列が存在する場合、内側が不定幅になり横向きスクロールが
  効かない可能性があります、プラットフォーム制限として登録済み）
- 文案は share locales（`table.empty` / `table.filterReset` /
  `table.filterConfirm`）を利用し、`<lh-config-provider locale="en-US">` または
  `setLhConfig({ locale })` で切り替わります。言語が未ヒットの場合は中国語に
  フォールバックします
- フィルターパネルの位置決めは開いた時に一度だけ計測され、ページのスクロール /
  サイズ変化では再配置しません（端上に統一されたスクロールサイズの監視チャンネルが
  ないため、dropdown と同一口径）。パネルの計測失敗時は自動的に閉じて警告し、
  「マスクがあるのにパネルが見えない」という不整合状態を避けます
