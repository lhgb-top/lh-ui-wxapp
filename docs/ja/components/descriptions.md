# Descriptions 記述リスト

テーブルレイアウトで読み取り専用の情報をグループで表示します：ラベル + コンテンツ。
複数列と列のまたがり（span）をサポートします。

<div class="sim-frame">
  <div style="padding-top: 12px;" class="lh-descriptions">
    <div class="lh-descriptions__header">アカウント情報</div>
    <div class="lh-descriptions__body">
      <div class="lh-descriptions__row" style="display: flex;">
        <div class="lh-descriptions__label" style="flex: 0 0 16.6667%;">ユーザー名</div>
        <div class="lh-descriptions__content" style="flex: 0 0 16.6667%;">lhgb</div>
        <div class="lh-descriptions__label" style="flex: 0 0 16.6667%;">ロール</div>
        <div class="lh-descriptions__content" style="flex: 0 0 16.6667%;">メンテナー</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">実機描画ではありません · 実際の表示は開発者ツールのプレビューを参照してください</p>

## 基本的な使い方

```xml
<lh-descriptions
  title="アカウント情報"
  items="{{items}}"
></lh-descriptions>
```

```ts
Page({
  data: {
    items: [
      { label: 'ユーザー名', value: 'lhgb' },
      { label: 'ロール', value: 'メンテナー' },
      { label: 'リポジトリ', value: 'lh-ui-wxapp', span: 2 },
    ],
  },
})
```

## 境界線付き

```xml
<lh-descriptions title="境界線付き" column="2" border items="{{items}}"></lh-descriptions>
```

項目は `span` を正規化して改行され（デフォルトは 1、列幅を超える場合はクランプ）、
最終行が満たない場合は自動で埋められます。

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| title | タイトル | string | — |
| column | 1 行あたりの列数 | number | `3` |
| border | 境界線を表示 | boolean | `false` |
| items | 項目リスト（`label` / `value` / `span`） | array | `[]` |

## Items フィールド

| フィールド | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| label | 項目のラベル | string | — |
| value | 項目のコンテンツ | string / number | — |
| span | 占有する列数（デフォルトは 1、column を超える場合はクランプ） | number | — |
