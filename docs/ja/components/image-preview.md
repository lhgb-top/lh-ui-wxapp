# ImagePreview 画像プレビュー

画像プレビュー：画像リストを全画面で閲覧し、ネイティブのピンチズームとスワイプを
サポートします。トリガーは default slot が包み込み、クリックで開きます。
`selectComponent` 経由で `open(index)` / `close()` を呼び出す命令的サービスも可能です。

> **プラットフォーム差異（登録）**：本端は **`wx.previewImage` ネイティブ API の薄いラッパー**
> にフォールバックします——web 三端が自前描画する形態（portal + ジェスチャー + 自前描画
> swiper）は本端では提供されず、ネイティブプレビューがズーム / スワイプ / ピンチ能力を
> 無料で備えています。コンポーネント自体は**オーバーレイ / swiper / ジェスチャー層を
> レンダリングせず**、ルートビューはトリガーのラッパー（default slot）のみです。インデックスの
> 換算（loop 巻き戻し / 境界クランプ）、開閉判定、インデックス文案、アクセシビリティラベルは
> すべて share core/image-preview の純関数を消費します。`swipe-duration` /
> `close-on-press-overlay` / `show-close` / `min-zoom` / `max-zoom` は **API 面との
> 整合のためのプレースホルダー**で、`wx.previewImage` に対応する能力がなく、**本端では
> 効力を持ちません**。`close()` にネイティブの关闭 API は存在しないため、
> `model-value = -1` を設定し `close` イベントを発火します。

<div class="sim-frame">
  <div style="position:relative;width:280px;height:180px;background:#000;border-radius:8px;overflow:hidden;display:flex;align-items:center;justify-content:center;">
    <div style="width:180px;height:120px;background:linear-gradient(135deg,#2b4c7c 0%,#5b8c5a 60%,#c4a35a 100%);border-radius:4px;opacity:0.85;"></div>
    <div style="position:absolute;top:12px;left:50%;transform:translateX(-50%);padding:2px 12px;border-radius:4px;color:#fff;background:rgba(0,0,0,0.5);font-size:12px;line-height:1.5;">2 / 4</div>
    <div style="position:absolute;top:12px;right:12px;width:24px;height:24px;border-radius:50%;background:rgba(0,0,0,0.5);color:#fff;font-size:13px;display:flex;align-items:center;justify-content:center;">×</div>
  </div>
</div>
<p class="sim-note">実機描画ではありません · 実際の表示は開発者ツール / 実機の wx.previewImage を参照してください（上図は構造のイメージです）</p>

## 基本的な使い方

`images` は画像アドレスのリスト、`model-value` は現在のインデックス（`-1` = 閉じる、
制御）です。default slot がトリガーを包み込み、クリックすると現在のインデックスから
開きます：

```xml
<lh-image-preview
  images="{{ images }}"
  model-value="{{ currentIndex }}"
  bind:change="onChange"
  bind:close="onClose"
>
  <image src="{{ images[0] }}" mode="aspectFill" />
</lh-image-preview>
```

```ts
Page({
  data: { images: ['a.jpg', 'b.jpg'], currentIndex: -1 },
  onChange(event: { detail: { index: number } }) {
    this.setData({ currentIndex: event.detail.index })
  },
  onClose() {
    this.setData({ currentIndex: -1 })
  },
})
```

## メソッド呼び出し

`selectComponent` 経由で `open(index)` / `close()` を呼び出します：

```xml
<lh-image-preview id="preview" images="{{ images }}" />
<button bindtap="onOpen">2 枚目を開く</button>
```

```ts
onOpen() {
  this.selectComponent('#preview')?.open(1) // index 省略時は 0
}
```

`open(index)` のインデックスは share の `resolveImagePreviewIndex` で正規化します：
`loop=true`（デフォルト）の場合は範囲外 / 負数を総数で剰余巻き戻し、それ以外は
先頭 / 末尾にクランプします。

## Events

| イベント | 説明 | コールバック引数 |
| --- | --- | --- |
| change | `open()` が正常に開いた後に発生（ネイティブプレビューの切り替えはコールバックしないため、制御の書き戻しは使用側が追従します） | `{ index: number }` |
| close | `close()` が発生（`wx.previewImage` にネイティブの閉じるコールバックはありません） | `{}` |
| update:model-value | `open()` / `close()` が modelValue を書き戻す時に発生（dialog / drawer の口径に整合） | `{ value: number }` |

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| images | 画像アドレスのリスト（空配列の場合 `open()` は開かないようにガードします） | `string[]` | `[]` |
| model-value | 現在のインデックス（制御；`-1` = 閉じる） | `number \| null` | `-1` |
| loop | ループページめくり（`open(index)` のインデックス正規化に作用） | `boolean` | `true` |
| show-index | インデックス表示（本端は自前描画のインジケーターをレンダリングせず、`indexText` ビューフィールドのみ産出） | `boolean` | `true` |
| swipe-duration | スワイプアニメーション時間 ms（**API 面整合のプレースホルダー、効力なし**） | `number \| null` | `300` |
| close-on-press-overlay | オーバーレイクリックで閉じる（**API 面整合のプレースホルダー、効力なし**） | `boolean` | `true` |
| show-close | 閉じるボタンを表示（**API 面整合のプレースホルダー、効力なし**） | `boolean` | `true` |
| min-zoom | ピンチズームの下限（**API 面整合のプレースホルダー、ネイティブプレビューがズームを自管するため効力なし**） | `number \| null` | `1` |
| max-zoom | ピンチズームの上限（**API 面整合のプレースホルダー、ネイティブプレビューがズームを自管するため効力なし**） | `number \| null` | `3` |

## メソッド

| メソッド名 | 説明 | 引数 |
| --- | --- | --- |
| open | ネイティブプレビューを開く（index 省略時は 0、loop で正規化。空リストはガードして開かない） | `(index?: number)` |
| close | 閉じる（ネイティブの閉じる API なし：modelValue = -1 を設定し close イベントを発火） | — |

## アクセシビリティ

ルートビューは `aria-role="button"` + `aria-label`（カスタムラベル未指定時は
「画像プレビュー 第 i / N 枚」にフォールバック）。開閉状態は share の
`getImagePreviewClassNames` が産出する `lh-image-preview--visible` 修飾で表現されます
（本端のテンプレートはオーバーレイをレンダリングせず、クラス名は開閉状態の
ビューフィールドとしてのみ使用側の識別に供されます）。
