# Ellipsis テキスト省略

テキスト省略：複数行は CSS `line-clamp` を優先（行数は `--lh-ellipsis-rows` CSS 変数で駆動）、
`position="middle"` は JS 切り詰め（`truncateMiddle`、全端共通）で行います。展開 / 折りたたみ、
中間省略、カスタム action のユースケースをサポートします（単行の単純な省略は引き続き
Text コンポーネントの ellipsis を使用）。

> **プラットフォーム差異（登録）**：本端にプラットフォーム固有の処理はありません——end 位置は
> WXSS がサポートする `-webkit-line-clamp`、middle 位置は share core の `truncateMiddle` JS 切り詰め
> を使用し、切り詰めと状態換算はすべて share core の純関数を再利用しています。

<div class="sim-frame">
  <div style="max-width:280px;">
    <div style="display:-webkit-box;overflow:hidden;-webkit-box-orient:vertical;-webkit-line-clamp:1;word-break:break-all;font-size:14px;line-height:1.5;color:#1d2129;">lh-ui はマルチプラットフォームのコンポーネントライブラリファミリー、二つの血脈アーキテクチャ、八リポジトリ一斉展開</div>
    <div style="margin-top:8px;display:-webkit-box;overflow:hidden;-webkit-box-orient:vertical;-webkit-line-clamp:2;word-break:break-all;font-size:14px;line-height:1.5;color:#1d2129;">lh-ui はマルチプラットフォームのコンポーネントライブラリファミリー、二つの血脈アーキテクチャ、八リポジトリ一斉展開</div>
    <div style="margin-top:8px;font-size:14px;color:#1d2129;">lh-ui は一…ドキュメントサイト 10 箇所完備</div>
    <div style="margin-top:8px;font-size:14px;color:#1d2129;">lh-ui はマルチプラットフォームのコンポーネントライブラリファミリー…<span style="color:#2b4c7c;font-size:12px;">展開</span></div>
  </div>
</div>
<p class="sim-note">実機描画ではありません · 実際の表示は開発者ツールのプレビューを参照してください</p>

## 基本的な使い方

```xml
<lh-ellipsis content="{{longText}}" />
<lh-ellipsis content="{{longText}}" rows="{{2}}" />
<lh-ellipsis content="{{longText}}" position="middle" />
```

## 制御付き展開

`expanded` プロパティを渡すと制御になり、`change` イベントは action クリックのたびに
発生します。使用側はこれに基づいて `expanded` を書き戻せます：

```xml
<lh-ellipsis
  content="{{longText}}"
  rows="{{2}}"
  expandable="{{true}}"
  bind:change="onEllipsisChange"
/>
```

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| content | テキスト内容 | `string` | `''` |
| rows | 折りたたみ時の表示行数（>= 1；不正な値は 1 に正規化） | `number` | `1` |
| expandable | 展開 / 折りたたみ action をレンダリング | `boolean` | `false` |
| expanded | 展開状態（制御；未指定時は内部で自己管理） | `boolean` | — |
| action-text | action 文案（未指定時は i18n ellipsis.expand / collapse） | `string` | `''` |
| position | 切り詰め位置：end は CSS line-clamp、middle は単行 JS 切り詰め | `'end' \| 'middle'` | `'end'` |
| ellipsis-label | アクセシビリティラベル（未指定時は内容の先頭 40 文字の要約） | `string` | `''` |

## Events

| イベント | 説明 | コールバック引数 |
| --- | --- | --- |
| change | 展開状態の変化（action クリックのたび） | `{ expanded: boolean }` |
| clickaction | action クリック（change と同時に発生） | `{}` |

## アクセシビリティ

action は独立した `text` ノード（`aria-role="button"`）で、`aria-expanded` が展開状態と
同期します。ルートノードは `aria-role="text"` + `aria-label` で、デフォルトは内容の先頭
40 文字の要約です。
