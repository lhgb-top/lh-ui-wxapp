# TreeSelect ツリーセレクト

select のトリガー + 内包した `lh-tree` パネル（`lh-root-portal` でホスト +
2 フレーム計測定位 + ページ内の透明マスク）。share core に tree-select
モジュールはなく、本コンポーネントは登録済みのグルー組み合わせです：
ツリーのすべての純粋ロジックは lh-tree が core/tree の純関数を消費し、
本コンポーネントはコピーなしです（uniapp 端と同型に plus の形態へ合わせて
います）。

<div class="sim-frame">
  <div class="lh-tree-select">
    <div class="lh-tree-select__trigger">
      <span class="lh-tree-select__value">ディレクトリ 1 / サブディレクトリ 1-2</span>
      <span class="lh-tree-select__arrow">▾</span>
    </div>
  </div>
</div>
<p class="sim-note">実機描画ではありません · 実際の表示は開発者ツールのプレビューを参照してください</p>

## 基本的な使い方

```xml
<lh-tree-select data="{{data}}" model-value="{{value}}" bind:change="onChange"></lh-tree-select>
```

```ts
Page({
  data: {
    value: '',
    data: [
      { key: '1', label: 'レベル 1 ノード 1', children: [{ key: '1-1', label: 'レベル 2 ノード 1-1' }] },
    ],
  },
  onChange(event: { detail?: { value?: string } }) {
    this.setData({ value: event.detail?.value ?? '' })
  },
})
```

単一選択ではノードをタップすると選択されて閉じます。複数選択（`multiple`）
ではチェックボックスを表示し、値はチェックされたキーの配列です（親子で連動）。
トリガーへの表示は、選択済みキーの label を「、」区切りで結合したものです。

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| data | ツリーデータ | array | `[]` |
| model-value | 現在の値（単一選択は string / 複数選択は string[]） | string \| string[] | `null` |
| multiple | 複数選択 | boolean | `false` |
| disabled | 無効 | boolean | `false` |
| placeholder | プレースホルダーテキスト | string | `''` |

## プラットフォームメモ

- パネルは `wx:if` で制御します：開くたびに内包するツリーを再マウントし、
  現在の値を `default-*-keys` の初期値にします（端内のツリーは非制御状態）。
  プレースホルダーの文案はデフォルトで固定の中国語です
