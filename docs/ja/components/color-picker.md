# ColorPicker カラーピッカー

色の選択：彩度パネル + 色相 / 透明度のスライダー（タッチドラッグでリアルタイムに確定）+
プリセットカラーパレット + hex/rgb 入力。色の変換 / クラス名はすべて share core の
純関数（`parseColorString` / `formatColor` / `rgbToHsv` / `hsvToRgb` が真源）を利用します。

<div class="sim-frame">
  <div class="lh-color-picker lh-color-picker--medium">
    <span class="lh-color-picker__swatch" style="background-color: #2B4C7C;"></span>
    <span class="lh-color-picker__value">#2B4C7C</span>
  </div>
  <div style="height: 8px;"></div>
  <div class="lh-color-picker__panel" style="position: static; visibility: visible;">
    <div class="lh-color-picker__saturation" style="background-color: hsl(210, 100%, 50%);">
      <div class="lh-color-picker__saturation-pointer" style="left: 65%; top: 30%;"></div>
    </div>
    <div class="lh-color-picker__slider lh-color-picker__hue">
      <div class="lh-color-picker__slider-thumb" style="left: 58%;"></div>
    </div>
    <div class="lh-color-picker__predefine">
      <span class="lh-color-picker__predefine-item" style="background-color: #2B4C7C;"></span>
      <span class="lh-color-picker__predefine-item" style="background-color: #5B8C5A;"></span>
      <span class="lh-color-picker__predefine-item" style="background-color: #C4A35A;"></span>
      <span class="lh-color-picker__predefine-item" style="background-color: #B23A3A;"></span>
    </div>
  </div>
</div>
<p class="sim-note">実機描画ではありません · 実際の表示は開発者ツールのプレビューを参照してください</p>

## 基本的な使い方

```xml
<lh-color-picker model-value="{{color}}" bind:change="onChange"></lh-color-picker>
```

```ts
Page({
  data: { color: '#2B4C7C' },
  onChange(event: { detail?: { value?: string } }) {
    this.setData({ color: event.detail?.value ?? '' })
  },
})
```

## 透明度 / プリセットカラーパレット

`show-alpha` で透明度スライダーを有効化（チェッカーボード背景）します。
`predefine` にプリセット色の配列（hex / rgb 文字列、share `parseColorString` が解析、
不正な色はスキップ）を渡します：

```xml
<lh-color-picker
  model-value="{{color}}"
  show-alpha="{{true}}"
  predefine="{{['#2B4C7C', '#5B8C5A', '#C4A35A']}}"
></lh-color-picker>
```

## 出力フォーマット

`format` は `hex`（デフォルト）と `rgb` をサポートします。パネル内の入力欄は
2 ステップで確定（キーボードの完了キー / フォーカス喪失）し、不正な入力は
現在の値にフォールバックします：

```xml
<lh-color-picker format="rgb"></lh-color-picker>
```

## タッチドラッグ

彩度パネル / スライダーは uniapp MP 分岐と同構です：touchstart で軸を記録して
事前計測、touchmove で `touches[0]` のトラック矩形に対する相対位置を換算して
リアルタイムに確定、touchend でセッションを終了します。

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| model-value | 現在の色（hex / rgb 文字列、空文字列は未選択） | string | `''` |
| format | 出力フォーマット `hex` / `rgb` | string | `hex` |
| show-alpha | 透明度スライダー | boolean | `false` |
| predefine | プリセットカラーパレット（hex / rgb 文字列の配列） | array | `[]` |
| size | サイズ `small` / `medium` / `large` | string | `medium` |
| disabled | 無効 | boolean | `false` |
| clearable | クリア可能 | boolean | `false` |
| placeholder | 未選択時のプレースホルダー文案 | string | `''` |

## Events

| イベント | 説明 | コールバック引数 |
| --- | --- | --- |
| update:model-value | 色の変化（ドラッグでリアルタイム / 入力と色見本の確定時） | `{ value }` |
| change | 色の変化 | `{ value }` |
| clear | クリア | — |
| visible-change | パネルの表示・非表示 | `{ visible }` |

## プラットフォームメモ

- 彩度パネルの背景は現在の色相の hsl 単色です（uniapp MP 分岐と同様。「横向きは
  白→単色、縦向きは透明→黒」の二層グラデーションは share styles に該当ルールがなく、
  端末側で独断に視覚を補完せず、share 側での一律追加に委ねています）
- キーボードの微調整（APG slider pattern）は組み込みません：MP にキーボード
  イベントがないため、ドラッグ / 色見本 / 入力を基準とします
- aria 属性は組み込みません（MP にアクセシビリティ属性のチャンネルがありません）
