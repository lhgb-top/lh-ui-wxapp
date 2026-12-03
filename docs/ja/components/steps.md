# Steps ステップ

ユーザーが手順に沿ってタスクを完了できるよう導くナビゲーションバーです。

<div class="sim-frame">
  <div style="padding-top: 12px;" class="lh-steps lh-steps--horizontal">
    <div class="lh-steps__item lh-steps__item--finish"><div class="lh-steps__head"><view class="lh-steps__icon">✓</view></div><div class="lh-steps__main"><view class="lh-steps__title">情報を入力</view></div></div>
    <div class="lh-steps__item lh-steps__item--process"><div class="lh-steps__head"><view class="lh-steps__icon">2</view></div><div class="lh-steps__main"><view class="lh-steps__title">情報を確認</view></div></div>
    <div class="lh-steps__item"><div class="lh-steps__head"><view class="lh-steps__icon">3</view></div><div class="lh-steps__main"><view class="lh-steps__title">支払い完了</view></div></div>
  </div>
</div>
<p class="sim-note">実機描画ではありません · 実際の表示は開発者ツールのプレビューを参照してください</p>

## 基本的な使い方

```xml
<lh-steps current="{{current}}" clickable bind:change="onStepChange">
  <lh-step title="情報を入力" description="フォームの必須項目"></lh-step>
  <lh-step title="情報を確認" description="注文を確認"></lh-step>
  <lh-step title="支払い完了" description="発送待ち"></lh-step>
</lh-steps>
```

横向きで折り返す場合、行末項目の接続線は `--line-last` で除去します（子項目が自身の計測を報告、計測失敗時は付与しないフォールバック）。

## 縦方向

```xml
<lh-steps current="1" direction="vertical">
  <lh-step title="プロジェクトを作成" description="2026-11-03"></lh-step>
  <lh-step title="初版を提供" description="2026-11-04"></lh-step>
</lh-steps>
```

## Steps.props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| current | 現在のステップ番号（0 始まり） | number | `0` |
| direction | 方向（`horizontal` / `vertical`） | string | `horizontal` |
| clickable | ステップをタップで切り替え可能 | boolean | `false` |
| status | 現在のステータスの上書き（`process` / `finish` / `error` / `wait`） | string | — |

## Step.props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| title | タイトル | string | — |
| description | 説明テキスト | string | — |
| icon | カスタムアイコン（テキストグリフ、デフォルトは `✓` / `✕` / 連番） | string | — |

## Steps.events

| イベント | 説明 | コールバック引数 |
| --- | --- | --- |
| update:current | タップ切り替え可能時に返却 | `{ value }` |
| change | タップ切り替え可能時に発火 | `{ current }` |
