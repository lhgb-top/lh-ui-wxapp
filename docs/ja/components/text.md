# Text テキスト

テキストのタイポグラフィ：レベル（h1〜h6 / p / caption）、セマンティックカラー、
真偽値の修飾、省略とコピー。すべて share core の純関数
（`getTextClassNames` / `getEllipsisStyle` が真源）を利用します。

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 6px;">
    <span class="lh-text lh-text--h1">水墨风骨 · 一級見出し</span>
    <span class="lh-text lh-text--h2">二級見出し</span>
    <span class="lh-text lh-text--h3">三級見出し</span>
    <span class="lh-text lh-text--p">本文（p、デフォルトのレベル）</span>
    <span class="lh-text lh-text--caption">補助説明の小さな文字（caption）</span>
    <span class="lh-text lh-text--secondary">セカンダリテキスト</span>
    <span class="lh-text lh-text--success">成功のテキスト</span>
    <span class="lh-text lh-text--strong">太字</span>
    <span class="lh-text lh-text--mark">ハイライトマーカー</span>
    <span class="lh-text lh-text--code">コード形態</span>
  </div>
</div>
<p class="sim-note">実機描画ではありません · 実際の表示は開発者ツールのプレビューを参照してください</p>

## 基本的な使い方

```xml
<lh-text level="h2">二級見出し</lh-text>
<lh-text>本文（デフォルトは p レベル）</lh-text>
<lh-text level="caption">補助説明の小さな文字</lh-text>
```

## セマンティックカラーと真偽値修飾

```xml
<lh-text type="secondary">セカンダリテキスト</lh-text>
<lh-text type="success">成功のテキスト</lh-text>
<lh-text type="warning">警告のテキスト</lh-text>
<lh-text type="danger">危険のテキスト</lh-text>

<lh-text strong="{{true}}">太字</lh-text>
<lh-text italic="{{true}}">イタリック</lh-text>
<lh-text underline="{{true}}">下線</lh-text>
<lh-text mark="{{true}}">ハイライトマーカー</lh-text>
<lh-text code="{{true}}">コード形態</lh-text>
<lh-text disabled="{{true}}">無効</lh-text>
```

## テキストの省略

`ellipsis` に `true` を渡すと単行省略、数値を渡すと複数行省略の行数に
なります（上限 10、超過分は share `getEllipsisRows` の口径でクランプ）：

```xml
<lh-text ellipsis="{{true}}">単行省略：このテキストは長く、コンテナの幅を超えると省略記号で締めくくられます。</lh-text>
<lh-text ellipsis="{{2}}">2 行省略：このテキストは長く、2 行を超えると省略記号で締めくくられます。</lh-text>
```

## コピー可能

`copyable` を有効にするとコピーボタンをレンダリングします（`bind:copy` の
コールバックで実際に書き込まれたテキストを取得できます）：

```xml
<lh-text copyable="{{true}}" copy-text="コピー対象のテキスト内容" bind:copy="onCopy">
  コピーボタン付きテキスト
</lh-text>
```

```ts
Page({
  onCopy(event: { detail?: { text?: string } }) {
    console.log('コピー済み：', event.detail?.text ?? '')
  },
})
```

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| level | タイポグラフィのレベル `h1`〜`h6` / `p` / `caption` | string | `p` |
| type | セマンティックカラー `default` / `secondary` / `success` / `warning` / `danger` | string | `default` |
| strong | 太字 | boolean | `false` |
| italic | イタリック | boolean | `false` |
| underline | 下線 | boolean | `false` |
| mark | ハイライトマーカー | boolean | `false` |
| code | コード形態 | boolean | `false` |
| ellipsis | 省略：`true` は単行、数値は複数行の行数（上限 10） | boolean / number | `false` |
| copyable | コピー可能 | boolean | `false` |
| copy-label | コピーボタンの文案 | string | `复制` |
| copy-text | コピー内容（端内でのコピー元、プラットフォームメモを参照） | string | `''` |
| disabled | 無効（コピーボタンをレンダリングしない） | boolean | `false` |

## Events

| イベント | 説明 | コールバック引数 |
| --- | --- | --- |
| bind:copy | コピー成功（実際にクリップボードへ書き込まれた後に発火） | `{ text }` |

## Slots

| スロット | 説明 |
| --- | --- |
| default | テキストの内容 |

## プラットフォームメモ

- `copy-text` が未渡しの場合は空文字列にフォールバックして警告します：MP には
  スロットのテキストを検出する能力がなく、デフォルトスロットの文案はロジック層に
  届かないため、`copy-text` が端内でのコピー内容の唯一の信頼できる来源です
- expand / 折りたたみのインタラクションは接入しません（スロット内容を計測する
  能力がないため）
- 省略 / 下線の修飾はビルド期パッチで `.lh-text__content` の text ノードに適用
  されます（MP の view にはテキスト装飾と省略のレンダリング能力がありません）。
  複数行省略のインラインスタイルは share の `getEllipsisStyle` が産出します
  （`-webkit-line-clamp`）
- aria 属性は接入しません（MP にアクセシビリティ属性のチャンネルなし）
