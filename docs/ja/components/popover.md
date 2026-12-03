# Popover ポップオーバー

要素のタップ / hover でバルーンがポップアップし、比較的リッチな内容を
受け持ちます。

<div class="sim-frame">
  <div style="padding-top: 12px;">
    <span class="lh-popover__popper" style="position: static; display: inline-block; padding: 10px 14px; background: #fff; border: 1px solid #dcdfe6; border-radius: 4px; box-shadow: 0 2px 8px rgba(0,0,0,0.08);">
      <div class="lh-popover__title" style="font-weight: 600; margin-bottom: 4px;">タイトル</div>
      <div class="lh-popover__content">これはバルーンの内容です。</div>
    </span>
  </div>
</div>
<p class="sim-note">実機描画ではありません · 実際の表示は開発者ツールのプレビューを参照してください</p>

## 基本的な使い方

```xml
<lh-popover title="タイトル" placement="top">
  <lh-button size="small">タップしてポップアップ</lh-button>
  <view slot="content">これはバルーンの内容です。</view>
</lh-popover>
```

トリガーはデフォルトスロットに、バルーンの内容は `content` の名前付きスロットに
置きます。ポップオーバー層は root-portal + 2 フレーム計測定位（方位反転 +
矢印がトリガーの中心を指す）で動作します。

## 方位 / 幅 / 矢印

```xml
<lh-popover placement="bottom" width="200"></lh-popover>
<lh-popover arrow="{{false}}"></lh-popover>
```

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| placement | ポップアップ方位（share の 12 方位） | string | `top` |
| trigger | トリガー方式（hover / focus は端末ではタップにフォールバック） | string | `click` |
| width | ポップオーバー層の幅 | string / number | — |
| title | タイトル | string | — |
| visible | 表示するか（制御） | boolean | `false` |
| disabled | 無効化 | boolean | `false` |
| arrow | 矢印を表示 | boolean | `true` |

## Slots

| スロット | 説明 |
| --- | --- |
| default | トリガー |
| content | バルーンの内容 |

## Events

| イベント | 説明 | コールバック引数 |
| --- | --- | --- |
| update:visible | 表示 / 非表示の変化 | `{ value }` |
| show / hide | 表示 / 非表示 | — |
