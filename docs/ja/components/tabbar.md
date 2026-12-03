# Tabbar タブバー

アプリケーションレベルのボトムナビゲーション：`items` で駆動するタブ項目の並び
（アイコン + 文案 + バッジ / ドット）。アクティブ項目は制御されます
（`model-value`、範囲外はクランプ）。fixed はデフォルト `true`（z-index 1050、
navbar より高く floating-panel より低い）、placeholder はデフォルト `true` で
プレースホルダーを確保してコンテナの潰れを防ぎ、`safe-area-inset-bottom` は
デフォルト `true` で底部のセーフエリアを予約します。ルーティングは統合しません：
切り替え時に `select` + `update:model-value` を発火するため、使用側は
コールバック内で `wx.switchTab` などを各自に呼び出します。

> **プラットフォーム差異（登録）**：アイコンは iconfont のグリフクラスとして
> レンダリングされます（小プログラムのテンプレートは SVG をサポートしない、
> lh-icon と同一口径）。アクティブ状態のアイコン `activeIcon` は未指定時に
> `icon` へフォールバックします。プレースホルダーのジオメトリは本端で実装されます
> （`.lh-tabbar__placeholder` ビュー、高さ 50px は share styles のトークンと同値）。

<div class="sim-frame">
  <div style="padding: 12px 0;">
    <div style="display: flex; align-items: stretch; height: 50px; background: #FFFFFF; border-top: 1px solid #E5E0D8;">
      <div style="position: relative; flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; color: #2B4C7C; font-size: 12px;">
        <span class="lh-iconfont lh-iconfont--home" style="font-size: 22px; line-height: 1;"></span>
        <span>ホーム</span>
      </div>
      <div style="position: relative; flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; color: #5A5A5A; font-size: 12px;">
        <span class="lh-iconfont lh-iconfont--find" style="font-size: 22px; line-height: 1;"></span>
        <span>発見</span>
        <span style="position: absolute; top: -2px; left: 50%; transform: translateX(-50%); min-width: 16px; padding: 0 4px; border-radius: 8px; background: #C45656; color: #FFF; font-size: 10px; line-height: 16px; text-align: center;">5</span>
      </div>
      <div style="position: relative; flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; color: #5A5A5A; font-size: 12px;">
        <span class="lh-iconfont lh-iconfont--message" style="font-size: 22px; line-height: 1;"></span>
        <span>メッセージ</span>
        <span style="position: absolute; top: 0; left: 50%; transform: translateX(4px); width: 8px; height: 8px; border-radius: 50%; background: #C45656;"></span>
      </div>
      <div style="position: relative; flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; color: #B9BDC5; font-size: 12px;">
        <span class="lh-iconfont lh-iconfont--user" style="font-size: 22px; line-height: 1;"></span>
        <span>マイ</span>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">実機描画ではありません · 実際の表示は開発者ツールのプレビューを参照してください（バッジとドットは絶対配置です）</p>

## 基本的な使い方

`items` はタブ項目のリスト、`model-value` はアクティブなインデックスです（制御、範囲外はクランプ）：

```xml
<lh-tabbar
  model-value="{{active}}"
  items="{{items}}"
  bind:select="onSelect"
  bind:update:model-value="onUpdate"
/>
```

```ts
Page({
  data: {
    active: 0,
    items: [
      { text: 'ホーム', icon: 'home' },
      { text: '発見', icon: 'find', activeIcon: 'find-fill' },
      { text: 'メッセージ', icon: 'message', dot: true },
      { text: 'マイ', icon: 'user' },
    ],
  },
  onSelect(e) {
    const { index, item } = e.detail
    this.setData({ active: index })
    console.log('切り替え先：', item.text)
  },
  onUpdate(e) {
    this.setData({ active: e.detail.value })
  },
})
```

## バッジとドット

`badge` は数値バッジ（`>99` で `99+` 表示）、`dot` はドットによる通知です。
両方を渡した場合は `badge` が優先されます：

```xml
<lh-tabbar
  model-value="{{0}}"
  items="{{[
    { text: 'メッセージ', icon: 'message', badge: 120 },
    { text: '動態', icon: 'find', dot: true },
  ]}}"
/>
```

## 無効化された項目

`disabled` の項目はグレーアウトし、タップしても何も起こりません（`select` を発火しません）：

```xml
<lh-tabbar
  model-value="{{0}}"
  items="{{[
    { text: 'ホーム', icon: 'home' },
    { text: '無効', icon: 'user', disabled: true },
  ]}}"
/>
```

## 非固定形態

`fixed="{{false}}"` の場合はドキュメントフローに沿ってレンダリングされます
（プレースホルダーなし）。`safe-area-inset-bottom` が底部のセーフエリアの
余白を制御します：

```xml
<lh-tabbar model-value="{{0}}" items="{{items}}" fixed="{{false}}" safe-area-inset-bottom="{{false}}" />
```

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| model-value | アクティブ項目のインデックス（制御、範囲外はクランプ） | number | `0` |
| items | タブ項目のリスト（下表を参照） | array | `[]` |
| fixed | 底部に固定 | boolean | `true` |
| placeholder | fixed 時にプレースホルダーでコンテナの潰れを防止 | boolean | `true` |
| safe-area-inset-bottom | 底部セーフエリアの余白 | boolean | `true` |

### items 項目

| フィールド | 説明 | 型 |
| --- | --- | --- |
| text | タブの文案 | string |
| icon | アイコン名（iconfont のグリフ名） | string |
| activeIcon | アクティブ状態のアイコン名（未指定時は icon を使用） | string |
| dot | ドットによる通知（badge と相互排他、badge が優先） | boolean |
| badge | 数値バッジ（>99 で 99+ 表示、true の場合はドットを表示） | number / true |
| disabled | この項目を無効化（グレーアウトしてタップ不可） | boolean |

## Events

| イベント | 説明 | コールバック引数 |
| --- | --- | --- |
| select | タブの切り替え（無効化された項目およびアクティブ項目の再タップでは発火しません） | `{ index, item }` |
| update:model-value | アクティブインデックスの変化（制御チャネル） | `{ value }` |
