# Calendar カレンダー

view のみの 7 列グリッド（42 マスを週ごとに分行、share `generateCalendarDays` が真源）、
月のページめくりは `shiftCalendarMonth` です。単一選択 / range（2 回のクリックで開始と終了を確定）/
multiple の三つの選択モードを持ちます。input モードはトリガーフィールド + インラインパネルの
折りたたみです。

<div class="sim-frame">
  <div class="lh-calendar">
    <div class="lh-calendar__panels">
      <div class="lh-calendar__panel">
        <div class="lh-calendar__header">
          <div class="lh-calendar__title">2026年 11月</div>
        </div>
        <div class="lh-calendar__nav">
          <div class="lh-calendar__nav-row">
            <span class="lh-calendar__weekday">日</span>
            <span class="lh-calendar__weekday">月</span>
            <span class="lh-calendar__weekday">火</span>
            <span class="lh-calendar__weekday">水</span>
            <span class="lh-calendar__weekday">木</span>
            <span class="lh-calendar__weekday">金</span>
            <span class="lh-calendar__weekday">土</span>
          </div>
        </div>
        <div class="lh-calendar__grid">
          <div class="lh-calendar__row">
            <span class="lh-calendar__cell">1</span>
            <span class="lh-calendar__cell">2</span>
            <span class="lh-calendar__cell">3</span>
            <span class="lh-calendar__cell">4</span>
            <span class="lh-calendar__cell">5</span>
            <span class="lh-calendar__cell">6</span>
            <span class="lh-calendar__cell lh-calendar__cell--today">7</span>
          </div>
          <div class="lh-calendar__row">
            <span class="lh-calendar__cell">8</span>
            <span class="lh-calendar__cell lh-calendar__cell--selected">9</span>
            <span class="lh-calendar__cell">10</span>
            <span class="lh-calendar__cell">11</span>
            <span class="lh-calendar__cell">12</span>
            <span class="lh-calendar__cell">13</span>
            <span class="lh-calendar__cell">14</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">実機描画ではありません · 実際の表示は開発者ツールのプレビューを参照してください</p>

## 基本的な使い方

```xml
<lh-calendar model-value="{{value}}" bind:change="onChange"></lh-calendar>
```

```ts
Page({
  data: { value: null as unknown as Date },
  onChange(event: { detail?: { value?: Date } }) {
    this.setData({ value: event.detail?.value ?? null })
  },
})
```

```xml
<lh-calendar selection="range" model-value="{{range}}"></lh-calendar>
<lh-calendar mode="input" model-value="{{value}}"></lh-calendar>
```

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| model-value | 現在の選択（単一選択は Date / range と multiple は Date[]。wxml バインディングは Date をシリアライズするため、コンポーネントが内蔵のフォールバック解析を行います：`Date` / 数値タイムスタンプ / `yyyy-MM-dd`[ `HH:mm`] 文字列、端内の制限事項を参照、properties は `type: null` の任意型として宣言） | Date \| number \| string \| Date[] | `null` |
| selection | 選択モード `single` / `range` / `multiple` | string | `single` |
| range | 選択可能な日付範囲の制約（範囲外の日付は無効化） | array | `null` |
| mode | 表示形態 `panel` 常駐 / `input` クリックで展開 | string | `panel` |
| panels | 同時に表示する月パネル数 | number | `1` |
| placeholder | input モードのプレースホルダーテキスト | string | `''` |
| close-on-select | input モードで選択後にパネルを自動的に折りたたむか | boolean | `true` |

## Events

| イベント | 説明 | コールバック引数 |
| --- | --- | --- |
| update:model-value | 選択の変化 | `{ value }` |
| change | 選択の変化 | `{ value }` |

## プラットフォームメモ

- `header` / `cell` 名前付きスロットは非対応（MP にスコープ付きスロットなし）
- キーボードナビゲーションは非対応（MP にキーイベントなし）、文案は固定で中国語
- `model-value` のフォールバック口径：wxml のデータバインディングは `Date` をシリアライズするため
  （タイムスタンプ / `yyyy-MM-dd` 文字列）、コンポーネントが内蔵のフォールバック解析を行います
  （`Date` / 数値タイムスタンプ / `yyyy-MM-dd`[ `HH:mm`] 文字列）。認識できない値は「今日」の
  アンカーにフォールバックします（date-picker の P-08 の予約口径と一致）。選択状態と書き戻し文案も
  同じ解析を経由します。その他のシリアライズ形態は呼び出し側で事前に上記三つの形態のいずれかに
  変換してください
