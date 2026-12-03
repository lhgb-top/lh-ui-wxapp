# Image 画像

画像コンテナ：切り抜きモード、遅延読み込み、失敗時のプレースホルダー、ネイティブ
プレビューを提供します。

> 端内の差異：プレビューは `wx.previewImage` ネイティブ API を使用します
> （plus 端の自前描画ズーム Viewer は teleport + document に依存するため小プログラムでは
> 使用できず、提供されません）。切り抜きは `<image mode>` を使用します。

<div class="sim-frame">
  <div style="display: flex; gap: 12px;">
    <div class="lh-image" style="width: 120px; height: 90px; border-radius: 8px; background: #f0f0f0;">
      <div class="lh-image__inner" style="width: 100%; height: 100%; background: linear-gradient(135deg, #9db8d9, #3a5a8c);"></div>
    </div>
    <div class="lh-image" style="width: 120px; height: 90px; border-radius: 8px; background: #f0f0f0;">
      <div class="lh-image__error" style="display:flex;align-items:center;justify-content:center;height:100%;font-size:12px;color:#8A8A8A;">alt プレースホルダー</div>
    </div>
  </div>
</div>
<p class="sim-note">実機描画ではありません · 実際の表示は開発者ツールのプレビューを参照してください</p>

## 基本的な使い方

```xml
<lh-image
  class="demo-img"
  src="https://…/ink-1.jpg"
  alt="山水"
  fit="cover"
></lh-image>
```

```css
/* demo-img：コンポーネントのサイズは使用側が指定します */
.demo-img { width: 120px; height: 90px; border-radius: 8px; }
```

## クリックプレビューと遅延読み込み

```xml
<lh-image
  src="https://…/ink-1.jpg"
  alt="山水"
  preview
  preview-src-list="{{['https://…/ink-1.jpg', 'https://…/ink-2.jpg']}}"
></lh-image>

<lh-image src="https://…/ink-2.jpg" alt="山水" lazy></lh-image>
```

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| src | 画像アドレス | string | — |
| alt | 代替テキスト（アクセシビリティ名 + 読み込み失敗時のプレースホルダー文案） | string | — |
| fit | 切り抜きモード（contain / cover / fill / none / scale-down） | string | `cover` |
| preview | クリックでプレビュー可能か（wx.previewImage） | boolean | `false` |
| preview-src-list | プレビュー画像リスト（未指定時は [src] に劣化） | string[] | `[]` |
| lazy | 遅延読み込み（`<image>` ネイティブの lazy-load） | boolean | `false` |

## Events

| イベント | 説明 | コールバック引数 |
| --- | --- | --- |
| bind:error | 画像の読み込み失敗（コンポーネントは alt プレースホルダーに切り替え済み） | — |
| bind:click | 画像のクリック | — |
