# Highlight ハイライト

テキストのキーワードハイライト：`content` を `keywords`（配列または単一文字列の
2 形態）で命中 segment / 通常 segment に分割し、命中 segment は `lh-highlight__mark` で
マークします（ファミリーのトークンで配色 + semibold）、通常 segment はプレーンテキストと
してレンダリングされます。検索結果のハイライト、重要情報の标注などのユースケースに
対応します。

> **プラットフォーム差異（登録）**：本端にプラットフォーム固有の処理はありません——
> segment 分割 / 命中カウント / 切り詰め / 大小文字の正規化はすべて share core の純関数
> （`splitByKeywords` など）を再利用します。wxml から関数は呼べないため、segment 系列
> （`segments`）は logic 層の `createLhHighlightViewState` が事前計算してテンプレートへ
> 直接渡しレンダリングします。複数キーワードは長さの降順でマッチします
> （最長優先、短い語が長い語を切断するのを防ぐため）。

<div class="sim-frame">
  <div style="max-width:320px;">
    <div class="lh-highlight" style="font-size:14px;line-height:1.5;color:#1d2129;">
      <span>lh-ui はマルチプラットフォームの</span><span class="lh-highlight__mark">コンポーネントライブラリ</span><span>ファミリー、二つの血脈アーキテクチャ</span>
    </div>
    <div class="lh-highlight lh-highlight--plain" style="margin-top:8px;font-size:14px;line-height:1.5;color:#1d2129;">
      <span>命中キーワードがない場合はプレーンテキストを保持（--plain）</span>
    </div>
    <div class="lh-highlight" style="margin-top:8px;font-size:14px;line-height:1.5;color:#1d2129;">
      <span>検索キーワード</span><span class="lh-highlight__mark">ハイライト</span><span>…</span>
    </div>
  </div>
</div>
<p class="sim-note">実機描画ではありません · 実際の表示は開発者ツールのプレビューを参照してください</p>

## 基本的な使い方

```xml
<lh-highlight content="{{longText}}" keywords="{{['lh-ui', 'コンポーネントライブラリ']}}" />
<!-- 単一文字列形態は等価 -->
<lh-highlight content="{{longText}}" keywords="コンポーネントライブラリ" />
```

## 大小文字の区別

デフォルトは大小文字を区別しません（命中比較は小文字への正規化で行い、命中 segment は
原文の大小文字を保持します）。`case-sensitive` を有効にすると厳密にマッチします：

```xml
<lh-highlight content="{{longText}}" keywords="lh-ui" case-sensitive="{{true}}" />
```

## カスタム命中スタイル

`highlight-class` は命中 segment の `lh-highlight__mark` の後に追加され、
`highlight-style` は命中 segment のインラインスタイルとして適用されます：

```xml
<lh-highlight
  content="{{longText}}"
  keywords="{{['ドキュメントサイト']}}"
  highlight-class="custom-mark"
  highlight-style="background-color: rgba(184, 134, 11, 0.12);"
/>
```

## 内容の切り詰め

`max-length` を超えると切り詰めて省略記号を補います（切り詰め後もキーワードは
分割に引き続き参加します）。未指定または `null` の場合は切り詰めません：

```xml
<lh-highlight content="{{longText}}" keywords="{{['コンポーネントライブラリ']}}" max-length="{{12}}" />
```

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| content | テキスト内容 | `string` | `''` |
| keywords | キーワード（配列または単一文字列の 2 形態） | `string \| string[]` | `[]` |
| case-sensitive | 大小文字を区別（デフォルトは小文字正規化で命中） | `boolean` | `false` |
| highlight-class | 命中マークのカスタムクラス名（`lh-highlight__mark` の後に追加） | `string` | `''` |
| highlight-style | 命中マークのカスタムインラインスタイル | `string` | `''` |
| max-length | 内容の最大長（超過時に切り詰めて省略記号を補足；`null` は切り詰めなし） | `number \| null` | `null` |
| highlight-label | アクセシビリティラベル（未指定時は表示内容の先頭 40 文字の要約） | `string` | `''` |

## アクセシビリティ

ルートノードは `aria-role="text"` + `aria-label`：カスタムラベル（`highlight-label`）が
優先され、デフォルトは表示内容（切り詰め後）の先頭 40 文字の要約です。本コンポーネントは
イベントを産出しません。
