# VirtualList 仮想リスト

固定高の仮想リスト：`scroll-view` がスクロールのビューポートを受け持ち +
phantom が総高さを確保 + window を translateY してウィンドウ計算します
（share の `computeRange` が真源）。`item-size` は宣明的な固定高です
（動的高モードは端上では接入しません、プラットフォームメモを参照）。

<div class="sim-frame">
  <div class="lh-virtual-list" style="height: 144px; overflow: hidden;">
    <div class="lh-virtual-list__phantom" style="position: relative;">
      <div class="lh-virtual-list__window">
        <div class="lh-virtual-list__item" style="height: 36px; line-height: 36px;">項目 0</div>
        <div class="lh-virtual-list__item" style="height: 36px; line-height: 36px;">項目 1</div>
        <div class="lh-virtual-list__item" style="height: 36px; line-height: 36px;">項目 2</div>
        <div class="lh-virtual-list__item" style="height: 36px; line-height: 36px;">項目 3</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">実機描画ではありません · 実際の表示は開発者ツールのプレビューを参照してください</p>

## 基本的な使い方

```xml
<lh-virtual-list data="{{items}}" height="{{320}}" item-size="{{48}}"></lh-virtual-list>
```

```ts
Page({
  data: {
    items: Array.from({ length: 500 }, (_, i) => ({
      key: i,
      text: 'リスト項目 ' + (i + 1),
    })),
  },
})
```

項目の文案は data 項目の `text` フィールドを取ります
（フォールバックは `String(item)`）。

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| data | データソース（項目の文案は text フィールドを取り、`String(item)` にフォールバック） | array | `[]` |
| height | コンテナの高さ（数値は px） | number \| string | `300` |
| item-size | 固定高モードの項目の高さ | number | `40` |
| overscan | オーバースキャンの項目数 | number | `2` |

## プラットフォームメモ

- `itemSize` の動的高は接入しません：関数は properties を跨いで渡せず、端上では
  `item-size` の宣明的な固定高のみをサポートします（MP に ResizeObserver なし、
  uniapp MP ブランチと同一口径）
- default スロットの項目テンプレートのカスタマイズは接入しません：MP には
  スコープ付きスロットがなく、項目内で index / item のデータを取得できないため、
  項目の文案は text フィールド経由になります
