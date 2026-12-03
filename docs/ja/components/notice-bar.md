# NoticeBar お知らせバー

 marquee 形式の通知：内容がコンテナから溢れるとき水平にスクロールし
（右端から入り左端へ出る、継ぎ目のないループ）、静止モードや複数行の
スタック表示もサポートします。`closeable` のクローズボタンは `close` を
発火したのち内部で非表示になり、`replay` メソッドで再再生できます
（`replay` を発火し、再度計測して開始します）。

> **プラットフォーム差異（登録）**：MP 端のスクロールは **setData 駆動**です
> ——web 端は CSS animation / rAF を使いますが、本端では 30ms ごとの
> ティックで `speed` × 30 / 1000 px ずつ進めます。ジオメトリ（スクロール要否、
> 1 ラウンドの所要時間、ループテキストの分割数）はすべて share core/notice-bar
> の純関数で換算します。**複数行の文案（`\n` 区切り）は静的にスタック**し、
> スクロールを駆動するのは単行シーンのみです（複数行スクロールは狭画面端末では
> 読み上げ上の意味がないため、端末側の登録口径です）。

<div class="sim-frame">
  <div style="display: flex; align-items: center; min-height: 36px; padding: 0 16px; background: #FDF6EC; color: #B8813B; font-size: 14px;">
    <span class="lh-iconfont lh-iconfont--notification" style="flex: 0 0 auto; margin-right: 4px; font-size: 16px; line-height: 1;"></span>
    <span style="flex: 1 1 auto; min-width: 0; height: 20px; overflow: hidden; white-space: nowrap; line-height: 20px;">
      <span style="display: inline-block;">システムお知らせ：lh-ui ファミリーに新たに 5 つのコンポーネント群が加わりました。ぜひお試しください。</span>
    </span>
    <span class="lh-iconfont lh-iconfont--close" style="flex: 0 0 auto; margin-left: 4px; font-size: 16px; line-height: 1;"></span>
  </div>
</div>
<p class="sim-note">実機描画ではありません · 実際の表示は開発者ツールのプレビューを参照してください（スクロールはランタイムの挙動です）</p>

## 基本的な使い方

`text` が通知の文案、`mode` は省略時 `roll` です（内容が溢れるときスクロール、
速度 60px/s、初回再生の遅延 1000ms）：

```xml
<lh-notice-bar text="システムお知らせ：lh-ui ファミリーに新たに 5 つのコンポーネント群が加わりました。ぜひお試しください。" />
```

## 左側アイコンとクローズボタン

`left-icon` は通知アイコン名（iconfont のグリフ名）。`closeable` は右側に
クローズボタンをレンダリングし、タップで `close` を発火したのちコンポーネント
内部で非表示になります：

```xml
<lh-notice-bar
  text="クローズ可能なお知らせ"
  left-icon="notification"
  closeable="{{true}}"
  bind:close="onClose"
/>
```

## 静止モード

`mode="none"` のとき内容は静止して表示されます（溢れない場合は roll モードでも
同様に静止します）：

```xml
<lh-notice-bar text="静止のお知らせ" mode="none" />
```

## 速度と初回遅延

`speed` はスクロール速度（px/s）、`delay` は初回再生の遅延（ms）：

```xml
<lh-notice-bar text="{{text}}" speed="{{40}}" delay="{{500}}" />
```

## 再再生

`selectComponent` でコンポーネントのインスタンスを取得し、`replay` メソッドを
呼び出します（`replay` イベントを発火し、再度計測してスクロールを開始します）：

```xml
<lh-notice-bar id="notice" text="{{text}}" closeable="{{true}}" bind:replay="onReplay" />
```

```ts
Page({
  onReplay() {
    console.log('重播')
  },
  replay() {
    this.selectComponent('#notice').replay()
  },
})
```

## 複数行の文案

`\n` で区切られた文案は行ごとに静的にスタックします（端末側の登録口径、
スクロールしません）：

```xml
<lh-notice-bar text="{{'1 行目のお知らせ\n2 行目のお知らせ'}}" mode="none" />
```

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| text | 通知の文案（`\n` 区切りで複数行のとき行ごとにレンダリング） | string | `''` |
| mode | 通知モード（`roll` marquee / `none` 静止） | string | `'roll'` |
| speed | スクロール速度 px/s | number | `60` |
| delay | 初回再生の遅延 ms | number | `1000` |
| closeable | 右側のクローズボタン | boolean | `false` |
| left-icon | 左側の通知アイコン名（iconfont のグリフ名） | string | `''` |

## Events

| イベント | 説明 | コールバック引数 |
| --- | --- | --- |
| close | クローズボタンのタップ（内部で非表示） | — |
| replay | 再再生（`replay` インスタンスメソッドがトリガー） | — |
