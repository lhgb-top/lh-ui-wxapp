# Navbar ナビゲーションバー

アプリレベルのトップナビゲーション：中央のタイトル + 左 / 右の操作
（テキストとアイコンの同時表示可）。`fixed` で上部固定すると自動的に
プレースホルダーを確保して塌陷を防ぎます（プレースホルダーの高さは 44px、
styles トークンと同値）。イベント `left-click` / `right-click` は内側の
`catchtap` から発火し、使用側はコールバック内で `wx.navigateBack` などの
ナビゲーションアクションを自行に処理します。

> **プラットフォーム差異（登録）**：fixed とプレースホルダーのジオメトリは本端で
> 実装しています（share styles の `--fixed` 修飾クラス + `.lh-navbar__placeholder`
> プレースホルダービュー）。placeholder は省略時 fixed に追従します
> （share の `resolveNavbarProps` が正規化）。

<div class="sim-frame">
  <div style="padding: 12px 0;">
    <div style="display: flex; align-items: center; height: 44px; padding: 0 16px; border-bottom: 1px solid #C9CDD4; background: #FFFFFF;">
      <div style="display: flex; align-items: center; gap: 4px; min-width: 0; color: #5A5A5A; font-size: 14px;">
        <span class="lh-iconfont lh-iconfont--arrow-left" style="font-size: 20px;"></span>
        <span>戻る</span>
      </div>
      <div style="flex: 1; text-align: center; font-size: 16px; font-weight: 500; color: #1F1F1F; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">lh-ui コンポーネントライブラリ</div>
      <div style="display: flex; align-items: center; gap: 4px; min-width: 0; color: #5A5A5A; font-size: 14px;">
        <span>設定</span>
        <span class="lh-iconfont lh-iconfont--setting" style="font-size: 20px;"></span>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">実機描画ではありません · 実際の表示は開発者ツールのプレビューを参照してください</p>

## 基本的な使い方

`title` が中央のタイトル、`left-text` / `left-icon` と `right-text` /
`right-icon` のいずれかが非空なら対応する操作領域がレンダリングされます：

```xml
<lh-navbar title="lh-ui コンポーネントライブラリ" left-text="戻る" left-icon="arrow-left" />
```

## 左 / 右操作のイベント

操作領域の `catchtap` が `left-click` / `right-click` を発火します（空の detail）：

```xml
<lh-navbar
  title="詳細"
  left-text="戻る"
  right-icon="setting"
  bind:left-click="onBack"
  bind:right-click="onSetting"
/>
```

```ts
Page({
  onBack() {
    wx.navigateBack({ delta: 1 })
  },
  onSetting() {
    wx.navigateTo({ url: '/pages/setting/setting' })
  },
})
```

## 上部固定とプレースホルダー

`fixed` は上部固定（z-index 1000、floating-panel とポップオーバースタックより下）。
`placeholder` は省略時 `fixed` に追従します（プレースホルダーで塌陷を防止）。
`placeholder="{{false}}"` を明示するとプレースホルダーを確保しません
（レイアウトは自前で管理）：

```xml
<lh-navbar title="上部固定" fixed="{{true}}" />
<!-- 次と等価 -->
<lh-navbar title="上部固定" fixed="{{true}}" placeholder="{{true}}" />
```

## 下部の区切り線

`bordered` はデフォルト `true`（下部の区切り線）。`bordered="{{false}}"` でクローズ：

```xml
<lh-navbar title="区切り線なし" bordered="{{false}}" />
```

## カスタムタイトルスロット

`title` が未渡しの場合、デフォルトスロットがタイトル領域の内容を受け持ちます：

```xml
<lh-navbar left-icon="arrow-left">
  <view style="display: flex; align-items: center; gap: 4px;">
    <text>カスタムタイトル</text>
  </view>
</lh-navbar>
```

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| title | 中央のタイトル | string | `''` |
| left-text | 左側のボタンテキスト（left-icon と同時表示可） | string | `''` |
| left-icon | 左側のアイコン名（iconfont のグリフ名） | string | `''` |
| right-text | 右側のボタンテキスト（right-icon と同時表示可） | string | `''` |
| right-icon | 右側のアイコン名（iconfont のグリフ名） | string | `''` |
| bordered | 下部の区切り線 | boolean | `true` |
| fixed | 上部固定 | boolean | `false` |
| placeholder | fixed 時のプレースホルダーで塌陷を防止（省略時 fixed に同じ） | boolean | — |

## Slots

| スロット | 説明 |
| --- | --- |
| default | タイトル領域（title が未渡し時に有効） |

## Events

| イベント | 説明 | コールバック引数 |
| --- | --- | --- |
| left-click | 左側操作のタップ（showLeft ゲートでレンダリング制御） | — |
| right-click | 右側操作のタップ（showRight ゲートでレンダリング制御） | — |
