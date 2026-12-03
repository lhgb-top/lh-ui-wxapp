# Tooltip ツールチップ

対象要素のタップ / ロングタップでテキストのヒントをポップアップします。

<div class="sim-frame">
  <div style="padding-top: 12px;">
    <span class="lh-tooltip__popper lh-tooltip__popper--dark" style="position: static; display: inline-block; padding: 6px 10px; background: #303133; color: #fff; border-radius: 4px; font-size: 12px;">
      <span class="lh-tooltip__content">これはヒントの文案です</span>
    </span>
  </div>
</div>
<p class="sim-note">実機描画ではありません · 実際の表示は開発者ツールのプレビューを参照してください</p>

## 基本的な使い方

```xml
<lh-tooltip content="これはヒントの文案です" placement="top">
  <lh-button size="small">上部のヒント</lh-button>
</lh-tooltip>
```

タップとロングタップは同一の表示 / 非表示ゲートを経由します。トリガーのルートは
inline-block に固定され、内容の幅まで縮みます。

## 最大幅

```xml
<lh-tooltip content="文案が長い場合は max-width で圧縮して折り返します。" max-width="160"></lh-tooltip>
```

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| content | 文案 | string | — |
| placement | ポップアップの方位（share の 12 方位） | string | `top` |
| trigger | トリガー方式（端上：click / ロングタップ、hover はタップにフォールバック） | string | `click` |
| max-width | 最大幅 | string / number | — |
| disabled | 無効 | boolean | `false` |

## Slots

| スロット | 説明 |
| --- | --- |
| default | トリガー |

## Events

| イベント | 説明 | コールバック引数 |
| --- | --- | --- |
| visible-change | 表示 / 非表示の変化（単一イベントで show / hide には分割しない） | `{ visible }` |

::: tip プラットフォームメモ
effect は dark に固定（uniapp 端と同じ）。表示 / 非表示の遅延は H5 の
hover / focus のみ有効で、click は即座に応答します。
:::
