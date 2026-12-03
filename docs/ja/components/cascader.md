# Cascader カスケードセレクト

カスケード選択：各列に一つの `scroll-view`（MP の view には信頼できるオーバーフロースクロールが
ないため）、展開パスは内部の `expandedValues` で駆動します。`filterable` のときポップアップ内は
検索結果リストになります。パス文案 / 検索 / パスの復元はすべて share core の純関数を使用します。

<div class="sim-frame">
  <div class="lh-cascader">
    <div class="lh-cascader__input">
      <span class="lh-cascader__input-inner">中国 / 広東 / 深セン</span>
      <span class="lh-cascader__arrow">▾</span>
    </div>
  </div>
  <div style="height: 8px;"></div>
  <div class="lh-cascader__input" style="max-width: 260px;">
    <div style="display: flex; flex-wrap: wrap; gap: 4px;">
      <span class="lh-cascader__tag">中国 / 広東</span>
      <span class="lh-cascader__tag">中国 / 浙江</span>
      <span class="lh-cascader__tag-more">+2</span>
    </div>
    <span class="lh-cascader__arrow">▾</span>
  </div>
</div>
<p class="sim-note">実機描画ではありません · 実際の表示は開発者ツールのプレビューを参照してください</p>

## 基本的な使い方

```xml
<lh-cascader model-value="{{value}}" options="{{options}}" bind:change="onChange"></lh-cascader>
```

```ts
Page({
  data: {
    value: [] as Array<string | number>,
    options: [
      {
        value: 'zhejiang', label: '浙江',
        children: [{ value: 'hangzhou', label: '杭州', children: [{ value: 'xihu', label: '西湖' }] }],
      },
    ],
  },
  onChange(event: { detail?: { value?: Array<string | number> } }) {
    this.setData({ value: event.detail?.value ?? [] })
  },
})
```

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| model-value | バインド値（emit-path のときはパス配列） | array | `[]` |
| options | カスケードデータ | array | `[]` |
| size | サイズ | string | `''` |
| disabled | 無効化 | boolean | `false` |
| clearable | クリア可能 | boolean | `true` |
| placeholder | プレースホルダー | string | `''` |
| readonly | 読み取り専用 | boolean | `false` |
| show-all-levels | 完全なパスを表示 | boolean | `true` |
| check-strictly | 任意のレベルを選択可能（葉を強制しない） | boolean | `false` |
| emit-path | 完全なパスを返す（false は末尾のレベルのみ返す） | boolean | `true` |
| separator | パスの区切り文字 | string | `/` |
| multiple | 複数選択（パネルの葉項目のクリックでチェックを切り替え、パネルは閉じない、値は末尾レベルの配列を送信、トリガーは tags で表示） | boolean | `false` |
| cascading | ホバー展開（端末ではクリック展開にフォールバック） | boolean | `true` |
| collapse-tags | 余分なタグを折りたたむ（端末ではシンプルに全件表示） | boolean | `false` |
| filterable | 絞り込み可能 | boolean | `false` |
| item-config | カスタムフィールドマッピング | object | — |
| placement | ポップアップ方位 | string | `bottom` |

## プラットフォームメモ

- `cascading` のホバー展開は H5 のみ、端末では一律にクリック展開です
- 複数選択のインタラクションは uniapp と同構：パネルの葉項目のクリックでチェックを切り替え
  （パネルは閉じない）、トリガーは tags で表示（タグの ✕ で削除）、`collapse-tags` 有効時は
  1 件 + `+N` カウントに折りたたみます。パネル項目のチェック状態は `--active` 修飾クラスで表現します
  （uniapp は checkbox、端末ではスタイルクラスで表現）
