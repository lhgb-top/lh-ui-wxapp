# Progress プログレスバー

操作の進捗を表示します：リニアなトラック + パーセンテージのテキスト。

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 16px; padding-top: 12px;">
    <div class="lh-progress">
      <div class="lh-progress__bar" style="height: 6px;">
        <div class="lh-progress__bar-inner" style="width: 30%; background-color: var(--lh-primary-color);"></div>
      </div>
      <div class="lh-progress__text">30%</div>
    </div>
    <div class="lh-progress">
      <div class="lh-progress__bar" style="height: 6px;">
        <div class="lh-progress__bar-inner" style="width: 100%; background-color: var(--lh-success-color);"></div>
      </div>
      <div class="lh-progress__text">100%</div>
    </div>
  </div>
</div>
<p class="sim-note">実機描画ではありません · 実際の表示は開発者ツールのプレビューを参照してください</p>

## 基本的な使い方

```xml
<lh-progress percentage="30"></lh-progress>
<lh-progress percentage="60"></lh-progress>
<lh-progress percentage="100"></lh-progress>
```

## 状態

```xml
<lh-progress percentage="80" status="success"></lh-progress>
<lh-progress percentage="70" status="warning"></lh-progress>
<lh-progress percentage="50" status="exception"></lh-progress>
```

`percentage` が 100 に達すると自動的に `success` とみなされます。

## カスタムカラーと線の太さ

```xml
<lh-progress percentage="45" color="#6a8eff"></lh-progress>
<lh-progress percentage="45" stroke-width="12"></lh-progress>
```

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| percentage | 進捗のパーセンテージ（0-100、自動的にクランプ） | number | `0` |
| type | タイプ（`circle` は端末では `line` にフォールバック） | string | `line` |
| status | 状態（`normal` / `success` / `warning` / `exception`） | string | `normal` |
| color | プログレスバーの色（文字列。関数形式は端末でサポート対象外） | string | — |
| stroke-width | 線の太さ（px） | number | `6` |
| width | circle のキャンバス幅（line 形態では消費しない） | number | `126` |
| show-text | テキストを表示 | boolean | `true` |

::: tip プラットフォームメモ
小プログラムのテンプレートは SVG をサポートしていないため、`type="circle"` は
line レンダリングにフォールバックします（uniapp の小プログラム端と一致）。
カスタムテキストフォーマット（`format`）と関数カラー（`color`）は、
データバインディングで関数を渡せないためサポートしていません。
:::
