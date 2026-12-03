# Watermark ウォーターマーク

ウォーターマーク：保護された内容の上に被せるタイル状のレイヤーです
（`pointer-events:none` + 選択防止）。テキストと画像の 2 つのモードが
あります。

> **プラットフォーム差異（登録）**：本端は **CSS グリッドタイル** 形態に
> 統一しています（uniapp と同一口径、canvas タイルなし）——view のグリッド
> セル + transform rotate でタイル状に並べ、タイル位置の換算は share core の
> `layoutWatermarkCells` 純関数を利用し、コンテナのサイズは
> createSelectorQuery のコンポーネントスコープで計測します。web の 3 端は
> canvas の dataURL 背景タイルです。

<div class="sim-frame">
  <div style="position:relative;min-height:120px;border:1px solid #e5e6eb;border-radius:8px;">
    <div style="padding:12px;">保護された内容</div>
    <div style="position:absolute;inset:0;overflow:hidden;pointer-events:none;opacity:0.15;">
      <div style="position:absolute;left:20px;top:16px;transform:rotate(-22deg);font-size:14px;color:#1d2129;">lh-ui 家族</div>
      <div style="position:absolute;left:120px;top:76px;transform:rotate(-22deg);font-size:14px;color:#1d2129;">lh-ui 家族</div>
    </div>
  </div>
</div>
<p class="sim-note">実機描画ではありません · 実際の表示は開発者ツールのプレビューを参照してください</p>

## 基本的な使い方

```xml
<lh-watermark content="lh-ui 家族" font-size="{{16}}" gap-x="{{120}}">
  <view class="content">
    <text>保護された内容：ウォーターマークはこの領域の上に重なりますが、インタラクションは妨げません。</text>
  </view>
</lh-watermark>
```

## 画像ウォーターマークと全画面

`image` は `content` より優先されます。`fullscreen` はビューポートを覆います
（fixed 配置）：

```xml
<lh-watermark image="/logo.png" opacity="{{0.2}}" fullscreen="{{true}}" />
```

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| content | ウォーターマークのテキスト（複数行は `\n` で区切る）。image が未渡しの場合に有効 | `string` | `''` |
| image | ウォーターマークの画像のアドレス。渡された場合は content より優先 | `string` | `''` |
| opacity | 全体の不透明度（0-1） | `number` | `0.15` |
| rotate | セルタイルの回転角度 | `number` | `-22` |
| gap-x | 水平方向の間隔 px | `number` | `100` |
| gap-y | 垂直方向の間隔 px（未渡しの場合は gap-x） | `number` | — |
| font-size | テキストの文字サイズ px（未渡しの場合は watermark.fontSize トークン） | `number` | — |
| font-color | テキストの色（未渡しの場合は color.text.primary トークン） | `string` | — |
| z-index | ウォーターマークレイヤーの重なり順（未渡しの場合は zIndex.normal） | `number` | — |
| fullscreen | true は全画面を覆い、false は最も近い位置指定された親に絶対配置 | `boolean` | `false` |
| disabled | ウォーターマークをオフにする（ウォーターマークレイヤーをレンダリングしない） | `boolean` | `false` |

## Slots

| スロット | 説明 |
| --- | --- |
| default | 保護された内容（ウォーターマークはその上に重なります） |

## アクセシビリティ

ウォーターマークレイヤーは `aria-hidden="true"`。ルートノードは
`aria-role="region"` + `aria-label` です。
