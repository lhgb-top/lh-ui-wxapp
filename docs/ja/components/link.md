# Link リンク

テキストリンク：セマンティックカラーと下線の形態は share core の純関数
（`getLinkClassNames` が真源）を利用します。端末側に `href` のナビゲーション
セマンティクスはなく、クリックは一律 `bind:click` で業務層に委ねます。

<div class="sim-frame">
  <div style="display: flex; flex-wrap: wrap; gap: 16px; align-items: center;">
    <span class="lh-link lh-link--default"><span class="lh-link__text" style="font-size: 14px;">デフォルトリンク</span></span>
    <span class="lh-link lh-link--primary"><span class="lh-link__text" style="font-size: 14px;">メイン</span></span>
    <span class="lh-link lh-link--success"><span class="lh-link__text" style="font-size: 14px;">成功</span></span>
    <span class="lh-link lh-link--warning"><span class="lh-link__text" style="font-size: 14px;">警告</span></span>
    <span class="lh-link lh-link--danger"><span class="lh-link__text" style="font-size: 14px;">危険</span></span>
    <span class="lh-link lh-link--info"><span class="lh-link__text" style="font-size: 14px;">情報</span></span>
    <span class="lh-link lh-link--primary lh-link--underline-always"><span class="lh-link__text" style="font-size: 14px;">下線常時表示</span></span>
    <span class="lh-link lh-link--disabled"><span class="lh-link__text" style="font-size: 14px;">無効</span></span>
  </div>
</div>
<p class="sim-note">実機描画ではありません · 実際の表示は開発者ツールのプレビューを参照してください</p>

## 基本的な使い方

```xml
<lh-link bind:click="onClick">詳細を表示</lh-link>
```

```ts
Page({
  onClick() {
    wx.showToast({ title: 'リンククリック（業務層で処理）', icon: 'none' })
  },
})
```

## セマンティックタイプ

```xml
<lh-link type="primary" bind:click="onClick">メイン</lh-link>
<lh-link type="success" bind:click="onClick">成功</lh-link>
<lh-link type="warning" bind:click="onClick">警告</lh-link>
<lh-link type="danger" bind:click="onClick">危険</lh-link>
<lh-link type="info" bind:click="onClick">情報</lh-link>
```

## 下線の形態

```xml
<lh-link type="primary" underline="always">下線常時表示</lh-link>
<lh-link type="primary" underline="none">下線なし</lh-link>
<lh-link type="primary" underline="hover">デフォルト（端末にホバーなし）</lh-link>
```

## 無効化

```xml
<lh-link type="primary" disabled="{{true}}" bind:click="onClick">無効なリンク</lh-link>
```

無効状態では `bind:click` は発火しません。

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| type | セマンティックタイプ `default` / `primary` / `success` / `warning` / `danger` / `info` | string | `default` |
| underline | 下線の形態 `always` / `hover` / `none` | string | `hover` |
| disabled | 無効化 | boolean | `false` |

## Events

| イベント | 説明 | コールバック引数 |
| --- | --- | --- |
| bind:click | クリック（無効状態では発火しない） | — |

## Slots

| スロット | 説明 |
| --- | --- |
| default | リンクの文案 |
| prefix | 前置きアイコン枠 |
| suffix | 後置きアイコン枠 |

## プラットフォームメモ

- `href` / `target` は接入しません：MP には a タグのナビゲーションセマンティクスがなく、
  クリックは一律 `bind:click` イベントで業務層に委ねます（uniapp MP と同一口径）
- hover の下線形態は端末では効きません（ホバーのセマンティクスなし）：デフォルトの hover
  形態は下線なしでレンダリングされ、`always` / `none` 修飾クラスはビルド期パッチにより
  `.lh-link__text` の text ノードに落とされます（view にはテキスト装飾の描画能力がありません）
- aria 属性は接入しません（MP にはアクセシビリティ属性のチャンネルがありません）
