# Spinner スピナー

軽量な回転式読み込みインジケーター：view + border の円環（小程序端に SVG はありません）。

<div class="sim-frame">
  <div style="display: flex; gap: 24px; align-items: center; padding-top: 12px;">
    <span class="lh-spinner lh-spinner--small" style="width: 16px; height: 16px;"></span>
    <span class="lh-spinner lh-spinner--medium" style="width: 24px; height: 24px;"></span>
    <span class="lh-spinner lh-spinner--large" style="width: 32px; height: 32px; color: #6a8eff;"></span>
  </div>
</div>
<p class="sim-note">実機描画ではありません · 実際の表示は開発者ツールのプレビューを参照してください</p>

## 基本的な使い方

```xml
<lh-spinner></lh-spinner>
```

## サイズ

```xml
<lh-spinner size="mini"></lh-spinner>
<lh-spinner size="small"></lh-spinner>
<lh-spinner size="medium"></lh-spinner>
<lh-spinner size="large"></lh-spinner>
<lh-spinner size="x-large"></lh-spinner>
```

## 色

```xml
<lh-spinner color="#6a8eff"></lh-spinner>
```

`color` を指定しない時はテキスト色（`currentColor` を継承）に従い、テキストと混在できます。

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| size | サイズ（`mini` / `small` / `medium` / `large` / `x-large`） | string | `medium` |
| color | 色（空文字はテキスト色に従う） | string | — |
