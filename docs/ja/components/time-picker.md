# TimePicker 時刻ピッカー

時刻の選択：時 / 分 / 秒の 3 列の `scroll-view`（`format` に `ss` が含まれる
場合のみ秒列をレンダリング）、`scroll-into-view` で現在の選択項目にアンカー
定位します。`lh-root-portal` でホスト + 2 フレーム計測定位 + ページ内の透明
マスク。列の生成 / 書式化 / 妥当性チェックは share core の純関数を利用します。

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 16px;">
    <div class="lh-time-picker">
      <div class="lh-time-picker__input">
        <span class="lh-time-picker__icon">🕐</span>
        <span class="lh-time-picker__value">10:30:00</span>
      </div>
    </div>
    <div class="lh-time-picker-panel" style="max-width: 260px;">
      <div class="lh-time-picker-panel__columns">
        <div class="lh-time-picker-panel__column">
          <div class="lh-time-picker-panel__column-title">時</div>
          <div class="lh-time-picker-panel__column-body">
            <div class="lh-time-picker-panel__column-item">09</div>
            <div class="lh-time-picker-panel__column-item lh-time-picker-panel__column-item--active">10</div>
            <div class="lh-time-picker-panel__column-item">11</div>
          </div>
        </div>
        <div class="lh-time-picker-panel__column">
          <div class="lh-time-picker-panel__column-title">分</div>
          <div class="lh-time-picker-panel__column-body">
            <div class="lh-time-picker-panel__column-item">29</div>
            <div class="lh-time-picker-panel__column-item lh-time-picker-panel__column-item--active">30</div>
            <div class="lh-time-picker-panel__column-item">31</div>
          </div>
        </div>
        <div class="lh-time-picker-panel__column">
          <div class="lh-time-picker-panel__column-title">秒</div>
          <div class="lh-time-picker-panel__column-body">
            <div class="lh-time-picker-panel__column-item lh-time-picker-panel__column-item--active">00</div>
            <div class="lh-time-picker-panel__column-item">01</div>
            <div class="lh-time-picker-panel__column-item">02</div>
          </div>
        </div>
      </div>
      <div class="lh-time-picker-panel__footer">
        <span class="lh-button lh-button--primary lh-button--medium" style="font-size: 12px;">確定</span>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">実機描画ではありません · 実際の表示は開発者ツールのプレビューを参照してください</p>

## 基本的な使い方

```xml
<lh-time-picker model-value="{{date}}" bind:change="onChange"></lh-time-picker>
```

```ts
Page({
  data: { date: null as unknown as Date },
  onChange(event: { detail?: { value?: Date } }) {
    this.setData({ date: event.detail?.value ?? null })
  },
})
```

2 ステップで確定：列内のタップ選択はそのまま反映されます（パネルは閉じず）、
「確定」をタップして送信します。

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| model-value | バインド値（Date、null は未選択） | Date \| null | `null` |
| size | サイズ | string | `''` |
| disabled | 無効 | boolean | `false` |
| clearable | クリア可能 | boolean | `true` |
| placeholder | プレースホルダー（未指定時は format に基づいて生成） | string | `''` |
| format | 時刻フォーマット（ss を含む場合のみ秒列を表示） | string | `HH:mm:ss` |
| readonly | 読み取り専用 | boolean | `false` |
| start | 開始時間（0〜23 との共通部分） | number | `0` |
| end | 終了時間 | number | `24` |
| step-hour | 時間列のステップ | number | `1` |
| step-minute | 分列のステップ | number | `1` |
| step-second | 秒列のステップ | number | `1` |

## プラットフォームメモ

- `arrowControl` の矢印ステップとキーボードナビゲーションは接入しません
  （MP にキーボードイベントなし、スクロールは scroll-view のネイティブ
  スクロールに委ねます）
- `disabledHours` / `disabledMinutes` / `disabledSeconds` は関数の props で、
  properties を跨いで渡せないため接入しません（`start` / `end` の時間範囲は
  引き続き有効です）
- 底欄の文案は share locales（`timepicker.now` / `timepicker.confirm`）を利用し、
  `<lh-config-provider locale="en-US">` または `setLhConfig({ locale })` で
  切り替わります。言語が未ヒットの場合は中国語にフォールバックします
