# Carousel カルーセル

横方向カルーセル：ネイティブの `swiper` をラップ（ジェスチャーは自作しない）、autoplay /
interval / circular のマッピング + change のコールバックを一元化し、dots は自前で描画します
（bottom はドキュメントフロー / overlay は重ね合わせ）。ページ番号の計算は
`@lh-ui/share/lib/core/carousel/logic` を使用します。

<div class="sim-frame">
  <div style="position: relative; height: 120px; border-radius: 8px; overflow: hidden; background: #2b4c7c; color: #fff; display: flex; align-items: center; justify-content: center;">
    山水 1 ページ目
    <div style="position: absolute; bottom: 8px; left: 0; right: 0; display: flex; gap: 8px; justify-content: center;">
      <span style="width: 8px; height: 8px; border-radius: 50%; background: #fff;"></span>
      <span style="width: 8px; height: 8px; border-radius: 50%; background: rgba(255,255,255,0.4);"></span>
      <span style="width: 8px; height: 8px; border-radius: 50%; background: rgba(255,255,255,0.4);"></span>
    </div>
  </div>
</div>
<p class="sim-note">実機描画ではありません · 実際の表示は開発者ツールのプレビューを参照してください</p>

> **プラットフォーム差異（登録）**：WeChat ネイティブの WXML にはスコープ付きスロットがなく、
> ページの内容は使用側がデフォルトスロットに**ネイティブの `swiper-item` を直接記述**します
> （パススルー形態）。ページ数は `count` で渡して自前描画の dots に供給します。
> web 三端の「デフォルトスロットの子要素から自動でページ数をカウント」/ uniapp の「items データ駆動」
> とは異なります。`show-arrow` は web デスクトップ向けの形態であり、本端では描画されません。

## 基本的な使い方

```xml
<lh-carousel count="{{3}}" height="{{140}}">
  <swiper-item><view class="page">第一页</view></swiper-item>
  <swiper-item><view class="page">第二页</view></swiper-item>
  <swiper-item><view class="page">第三页</view></swiper-item>
</lh-carousel>
```

## 自動カルーセルとループなし

```xml
<lh-carousel count="{{3}}" height="{{140}}" autoplay="{{3000}}" loop="{{false}}">
  <swiper-item><view class="page">第一页</view></swiper-item>
  <swiper-item><view class="page">第二页</view></swiper-item>
  <swiper-item><view class="page">第三页</view></swiper-item>
</lh-carousel>
```

## 制御（model-value）

```xml
<lh-carousel model-value="{{current}}" count="{{3}}" height="{{140}}" bind:change="onChange"></lh-carousel>
```

```ts
Page({
  data: { current: 0 },
  onChange(event: { detail?: { value?: number } }) {
    this.setData({ current: event.detail?.value ?? 0 })
  },
})
```

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| model-value | 現在のページ番号（制御、未渡時は非制御で自動進行） | `number` | — |
| count | ページ数（自前描画の dots に供給、ページ内容はデフォルトスロットに swiper-item を直接記述） | `number` | `0` |
| autoplay | 自動カルーセルの間隔 ms（0 / 未渡 = 自動なし） | `number` | `0` |
| loop | ループで先頭に戻る（swiper の circular にマッピング） | `boolean` | `true` |
| indicator | インジケーターの形態 | `"dots" \| "none"` | `'dots'` |
| indicator-position | インジケーターの位置 | `"bottom" \| "overlay"` | `'bottom'` |
| height | 高さ px | `number` | `200` |
| show-arrow | web デスクトップ向けの左右矢印（本端では描画されず、契約の枠のみ保持） | `boolean` | `false` |
| disabled | 無効化（グレーアウトし自動カルーセルを停止） | `boolean` | `false` |
| aria-label | アクセシブル名（未渡時はページ番号の読み上げ） | `string` | — |

## Events

| イベント | 説明 | detail |
| --- | --- | --- |
| change | ページ切替（autoplay / ジェスチャー / プログラムによる current を一元化） | `{ value }` |
| input | 制御時のページ番号の書き戻し（model-value 渡時に change に併せて発火） | `{ value }` |

## Slots

| 名称 | 説明 |
| --- | --- |
| default（デフォルト） | カルーセルページの内容：ネイティブの `swiper-item` を直接記述、各項が 1 ページ |

## アクセシビリティ

- ルート要素は `aria-role="region"` + `aria-roledescription="carousel"`、アクセシブル名は
  `aria-label` またはページ番号の読み上げ文案を取ります。dots の各点は `aria-label="n / total"` です
