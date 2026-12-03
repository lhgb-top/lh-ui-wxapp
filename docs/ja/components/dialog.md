# Dialog ダイアログ

ページレベルのマスク付きポップアップです。スクロールの貫通は `catchtouchmove` で
インターセプトします（小程序に DOM ベースの解法がないため）。

> 小程序に ESC キーがないため、`close-on-press-escape` は宣言として残します（API 整合）が、端末では効力を持ちません。

<div class="sim-frame">
  <!-- overlay クラスは fixed 配置ですが、シミュレーター内では局所的な絶対配置に変換されます -->
  <div class="lh-dialog__overlay" style="position: absolute; inset: 32px 12px;">
    <div class="lh-dialog" style="position: relative; inset: auto; transform: none; margin: 48px auto 0; width: 240px;">
      <div class="lh-dialog__header">
        <span class="lh-dialog__title">ヒント</span>
        <span class="lh-dialog__close lh-iconfont lh-iconfont--close"></span>
      </div>
      <div class="lh-dialog__body" style="font-size: 13px;">このレコードを削除してもよろしいですか？</div>
      <div class="lh-dialog__footer">
        <button class="lh-button lh-button--default lh-button--small">キャンセル</button>
        <button class="lh-button lh-button--primary lh-button--small">確定</button>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">実機描画ではありません · 実際の表示は開発者ツールのプレビューを参照してください</p>

## 基本的な使い方

```xml
<lh-button type="primary" bind:click="open">開く</lh-button>

<lh-dialog visible="{{visible}}" title="ヒント" bind:close="onClose">
  <view>コンテンツ領域</view>
  <view slot="footer">
    <lh-button bind:click="onClose">キャンセル</lh-button>
    <lh-button type="primary" bind:click="onConfirm">確定</lh-button>
  </view>
</lh-dialog>
```

```ts
Page({
  data: { visible: false },
  open() { this.setData({ visible: true }) },
  onClose() { this.setData({ visible: false }) },
  onConfirm() {
    this.setData({ visible: false })
  },
})
```

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| visible | 表示・非表示 | boolean | `false` |
| title | タイトル | string | — |
| width | 幅（数値の場合は px を補完） | number / string | — |
| top | 上端からのオフセット | string | — |
| lock-scroll | スクロールをロック（マスクの catchtouchmove） | boolean | `true` |
| close-on-click-modal | マスクのクリックで閉じる | boolean | `true` |
| close-on-press-escape | ESC で閉じる（端末では無視） | boolean | `true` |
| position | 位置 | string | `center` |
| z-index | 重なり（未指定場合は宣言を出力しない） | number | — |

## Slots

| スロット | 説明 |
| --- | --- |
| default | コンテンツ領域 |
| footer | 操作領域（ボタン行） |

## Events

| イベント | 説明 | コールバック引数 |
| --- | --- | --- |
| bind:open | 開く（visible が false から true に変化した時に発火） | — |
| bind:close | 閉じる | `{ reason }`（modalClick / close） |
