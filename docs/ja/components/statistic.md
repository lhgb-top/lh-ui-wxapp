# Statistic 統計数値

統計数値を表示します：タイトル、接頭辞、精度でフォーマットされた数値、接尾辞。

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 16px; padding-top: 12px;">
    <div>
      <div class="lh-statistic__title">アクティブユーザー</div>
      <div class="lh-statistic__content">
        <span class="lh-statistic__value">1,234,567</span>
      </div>
    </div>
    <div>
      <div class="lh-statistic__title">売上高</div>
      <div class="lh-statistic__content">
        <span class="lh-statistic__prefix">¥</span>
        <span class="lh-statistic__value">102,400.50</span>
        <span class="lh-statistic__suffix">万</span>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">実機描画ではありません · 実際の表示は開発者ツールのプレビューを参照してください</p>

## 基本的な使い方

```xml
<lh-statistic title="アクティブユーザー" value="1234567"></lh-statistic>
<lh-statistic title="売上高" value="102400.5" precision="2" prefix="¥"></lh-statistic>
```

## 巨大な数値

`value` に純粋な数字文字列を渡すと文字列フォーマットのパスを通り、`Number.MAX_SAFE_INTEGER` を超えても精度が落ちません：

```xml
<lh-statistic title="スノーフレーク ID のカウント" value="9007199254740993"></lh-statistic>
```

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| title | タイトル（数値の上の行） | string | — |
| value | 統計数値（文字列で巨大な数値も保持可能） | string / number | `0` |
| precision | 数値精度（小数桁数） | number | `0` |
| separator | 桁区切り（空文字はグループ化しない） | string | `,` |
| prefix | 接頭辞（¥ など） | string | — |
| suffix | 接尾辞（単位など） | string | — |
