# Tree ツリー

フラットなレンダリング：`flattenTree` が展開されたキーに基づいて可視リストへ
展開し、インデントはインラインの padding で受け持ちます（`level × 18 + 8`）。
チェックの連動（親子連動 / check-strictly）は share core の純関数を利用します。
仮想化モードは `scroll-view` で受け持ち + 固定行高 34px でウィンドウ計算します。

<div class="sim-frame">
  <div class="lh-tree">
    <div class="lh-tree__scroll">
      <div class="lh-tree-node lh-tree-node--selected" style="padding-left: 8px;">
        <span class="lh-tree-node__arrow lh-tree-node__arrow--expanded">▸</span>
        <span class="lh-tree-node__label">ディレクトリ 1</span>
      </div>
      <div class="lh-tree-node" style="padding-left: 26px;">
        <span class="lh-tree-node__arrow">▸</span>
        <span class="lh-tree-node__label">サブディレクトリ 1-1</span>
      </div>
      <div class="lh-tree-node" style="padding-left: 26px;">
        <span class="lh-tree-node__checkbox lh-tree-node__checkbox--checked"></span>
        <span class="lh-tree-node__label">サブディレクトリ 1-2（チェック済み）</span>
      </div>
      <div class="lh-tree-node lh-tree-node--disabled" style="padding-left: 8px; opacity: 0.5;">
        <span class="lh-tree-node__arrow">▸</span>
        <span class="lh-tree-node__label">ディレクトリ 2（無効）</span>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">実機描画ではありません · 実際の表示は開発者ツールのプレビューを参照してください</p>

## 基本的な使い方

```xml
<lh-tree data="{{data}}" default-expanded-keys="{{['1']}}" bind:select="onSelect"></lh-tree>
```

```ts
Page({
  data: {
    data: [
      { key: '1', label: 'レベル 1 ノード 1', children: [{ key: '1-1', label: 'レベル 2 ノード 1-1' }] },
      { key: '2', label: 'レベル 1 ノード 2' },
    ],
  },
  onSelect(event: { detail?: { key?: string } }) {
    console.log('select', event.detail?.key)
  },
})
```

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| data | ツリーデータ（`{key, label, children?, disabled?, isLeaf?}`） | array | `[]` |
| show-checkbox | チェックボックスを表示 | boolean | `false` |
| multiple | 複数選択（ノードのタップで選択を置き換えではなく切り替え） | boolean | `false` |
| expand-on-click-node | 葉でないノードのタップで展開 / 折りたたみ | boolean | `false` |
| default-expanded-keys | デフォルトで展開されたキー | array | `[]` |
| default-selected-keys | デフォルトで選択されたキー | array | `[]` |
| default-checked-keys | デフォルトでチェックされたキー | array | `[]` |
| expanded-keys | 制御された展開キー（非 null で制御が有効） | array | `null` |
| selected-keys | 制御された選択キー（非 null で制御が有効） | array | `null` |
| checked-keys | 制御されたチェックキー（非 null で制御が有効） | array | `null` |
| check-strictly | 親子のチェックを連動させない | boolean | `false` |
| disabled | 全体を無効化 | boolean | `false` |
| virtual | 大量データの仮想化 | boolean | `false` |
| virtual-height | 仮想化 scroll-view の高さ（px） | number | `300` |

## Events

| イベント | 説明 | コールバック引数 |
| --- | --- | --- |
| select | 選択の変化 | `{ key, selectedKeys }` |
| check | チェックの変化 | `{ key, checkedKeys }` |
| expand | 展開の変化 | `{ key, expanded, expandedKeys }` |
| node-click | ノードのタップ | `{ key }` |

## プラットフォームメモ

- `lazy` の遅延読み込みと `load` コールバックは接入しません（関数は
  properties を跨いで渡せないため）
- 制御モード：`expanded-keys` / `selected-keys` / `checked-keys` に空でない
  配列を渡すと制御が有効になります（切り替えは `update:expanded-keys` などの
  イベントのみ発火し、書き戻し後のビューは observer で駆動）。未渡し（null）
  の場合は `default-*-keys` で内部状態を初期化します（非制御の口径）。
  `node` の名前付きスロットは接入しません（ラベルは自前で描画）。
  キーボードナビゲーションは接入しません
