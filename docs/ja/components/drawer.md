# Drawer ドロワー

画面の端からスライドインする浮層で、詳細な操作をホストします。

<div class="sim-frame">
  <div style="padding-top: 12px;">
    <span class="lh-drawer__mask" style="display: inline-block; position: static; background: rgba(0,0,0,0.3); padding: 8px 16px; border-radius: 4px; color: #fff;">マスク</span>
    <span class="lh-drawer lh-drawer--right" style="display: inline-block; margin-left: 16px; padding: 8px 16px; background: #fff; border: 1px solid #dcdfe6; border-radius: 4px;">右側のパネル</span>
  </div>
</div>
<p class="sim-note">実機描画ではありません · 実際の表示は開発者ツールのプレビューを参照してください</p>

## 基本的な使い方

```xml
<lh-button bind:click="open">ドロワーを開く</lh-button>
<lh-drawer model-value="{{visible}}" title="タイトル" bind:update:model-value="onClose">
  <view>ドロワーのコンテンツ</view>
  <view slot="footer">フッターボタン</view>
</lh-drawer>
```

```ts
Page({
  data: { visible: false },
  open() { this.setData({ visible: true }) },
  onClose() { this.setData({ visible: false }) },
})
```

`model-value` は制御駆動で、変化は `update:model-value` で戻されます。出入の
トランジションはフェーズクラス + setTimeout の状態機械で実現します（300ms、
share scss の時間に整合）。

## 方向とサイズ

```xml
<lh-drawer direction="left" size="60%"></lh-drawer>
```

方向は `right` / `left` / `top` / `bottom`。サイズは左右が幅、上下が高さになり、
数値は px に変換されます。

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| model-value | 表示・非表示（制御） | boolean | `false` |
| title | タイトル | string | — |
| direction | 方向 | string | `right` |
| size | パネルのサイズ | string / number | `30%` |
| mask-closable | マスクのクリックで閉じる | boolean | `true` |
| show-close | 閉じるボタンを表示 | boolean | `true` |
| lock-scroll | スクロールの貫通をロック | boolean | `true` |
| close-on-esc | ESC で閉じる（端末に ESC はなく、宣言は無視） | boolean | `true` |

## Slots

| スロット | 説明 |
| --- | --- |
| default | ドロワー本体 |
| footer | フッター |

## Events

| イベント | 説明 | コールバック引数 |
| --- | --- | --- |
| update:model-value | 表示・非表示の変化 | `{ value }` |
| open | 開く（model-value false→true） | — |
| close | 閉じる | `{ reason }` |
