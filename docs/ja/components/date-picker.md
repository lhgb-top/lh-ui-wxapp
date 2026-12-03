# DatePicker 日付ピッカー

日付の選択：パネルは view で自前描画した 3 つのビュー（日付の 7 列グリッド ⇄ 月の
12 マス ⇄ 年の 12 マス、タイトルをタップして段階的にドリルダウン）で、
`lh-root-portal` でホスト + 2 フレーム計測定位 + ページ内の透明マスクを組み合わせます。
カレンダーの生成 / 書式化は share core の純関数を利用します。

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 16px;">
    <div class="lh-date-picker">
      <div class="lh-date-picker__input">
        <span class="lh-date-picker__icon">📅</span>
        <span class="lh-date-picker__value">2026-11-07</span>
        <span class="lh-date-picker__separator">〜</span>
        <span class="lh-date-picker__input-inner lh-date-picker__input-inner--placeholder">終了日</span>
      </div>
    </div>
    <div class="lh-date-picker-panel" style="max-width: 280px;">
      <div class="lh-date-picker-panel__header">
        <span class="lh-date-picker-panel__title"><span class="lh-date-picker-panel__title-text">2026年 11月</span></span>
      </div>
      <div style="display: grid; grid-template-columns: repeat(7, 1fr); text-align: center;">
        <span class="lh-date-picker-panel__weekday">日</span>
        <span class="lh-date-picker-panel__weekday">一</span>
        <span class="lh-date-picker-panel__weekday">二</span>
        <span class="lh-date-picker-panel__weekday">三</span>
        <span class="lh-date-picker-panel__weekday">四</span>
        <span class="lh-date-picker-panel__weekday">五</span>
        <span class="lh-date-picker-panel__weekday">六</span>
        <span class="lh-date-picker-panel__day">1</span>
        <span class="lh-date-picker-panel__day">2</span>
        <span class="lh-date-picker-panel__day">3</span>
        <span class="lh-date-picker-panel__day">4</span>
        <span class="lh-date-picker-panel__day">5</span>
        <span class="lh-date-picker-panel__day">6</span>
        <span class="lh-date-picker-panel__day">7</span>
      </div>
      <div class="lh-date-picker-panel__footer">
        <span class="lh-date-picker-panel__btn">今日</span>
        <span class="lh-date-picker-panel__btn">確定</span>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">実機描画ではありません · 実際の表示は開発者ツールのプレビューを参照してください</p>

## 基本的な使い方

```xml
<lh-date-picker model-value="{{date}}" bind:change="onChange"></lh-date-picker>
```

```ts
Page({
  data: { date: null as unknown as Date },
  onChange(event: { detail?: { value?: Date } }) {
    this.setData({ date: event.detail?.value ?? null })
  },
})
```

2 ステップで確定：パネル内の選択は一時保留となり、「確定」をタップした時に確定
されます（plus / uniapp と同じ）。月 / 年モードはタップで即時に選択されて閉じます。

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| model-value | バインド値（Date / 区間の二要素組 / null） | Date \| Date[] \| null | `null` |
| mode | モード `date` / `month` / `year` / `datetime` / `range` | string | `date` |
| size | サイズ | string | `''` |
| disabled | 無効 | boolean | `false` |
| clearable | クリア可能 | boolean | `true` |
| placeholder | プレースホルダー（未指定時は format に基づいて生成） | string | `''` |
| format | 表示フォーマット（`yyyy` / `MM` / `dd` の固定幅トークン） | string | `yyyy-MM-dd` |
| readonly | 読み取り専用 | boolean | `false` |
| range-separator | 区間のセパレーター | string | `至` |

## プラットフォームメモ

- `datetime` / `range` は家族の台帳 P-08 と一致して型のみ予約（外部から区間値が渡された
  場合、上書きされないことを確認済み）。`cellClassName` / `disabledDate` / `minDate` /
  `maxDate` は関数 / Date 型の props で properties を跨いで渡せないため、組み込みません
- キーボードナビゲーションは組み込みません（MP にキーボードイベントなし）。底欄の文案は
  share locales（`datepicker.today` / `datepicker.confirm`）を利用し、
  `<lh-config-provider locale="en-US">` または `setLhConfig({ locale })` で切り替わります。
  言語が未ヒットの場合は中国語にフォールバックします
