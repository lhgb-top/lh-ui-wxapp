# PullRefresh プルリフレッシュ

プルリフレッシュ：ジェスチャーの状態機械は pulling → loosing → loading → success と
遷移し、変位の換算と状態機械はすべて `@lh-ui/share/lib/core/pull-refresh/logic` の
純粋なロジックを消費します。本端のスクロールの受け皿はコンポーネント自身が
レンダリングする scroll-view です（`refresher-enabled` 系の prop を利用、
ジェスチャーは自前で書きません）。

<div class="sim-frame">
  <div style="max-height: 160px; overflow-y: auto; border: 1px solid #e5e6eb; border-radius: 8px; padding: 0 12px;">
    <div style="padding: 10px 0; border-bottom: 1px dashed #e5e6eb;">項目 1</div>
    <div style="padding: 10px 0; border-bottom: 1px dashed #e5e6eb;">項目 2</div>
    <div style="padding: 10px 0;">項目 3</div>
  </div>
</div>
<p class="sim-note">実機描画ではありません · 実際の表示は開発者ツールのプレビューを参照してください</p>

> **プラットフォーム差異（登録）**：uniapp/wxapp は scroll-view の refresher
> イベントにマッピングします。alipay 端には refresher がなく、ページレベルの
> `onPullDownRefresh` にフォールバックします（ページレベルの用法を登録）。
> web の 3 端は touch ジェスチャーです。

## 基本的な使い方

```xml
<lh-pull-refresh
  model-value="{{refreshing}}"
  head-height="{{50}}"
  bindinput="onInput"
  bindrefresh="onRefresh"
>
  <view wx:for="{{items}}" wx:key="*this" class="item">項目 {{item}}</view>
</lh-pull-refresh>
```

```ts
Page({
  data: { refreshing: false, items: [1, 2, 3], times: 0 },
  onInput(event: { detail?: { value?: boolean } }) {
    this.setData({ refreshing: event.detail?.value ?? false })
  },
  onRefresh() {
    setTimeout(() => {
      this.setData({ times: this.data.times + 1 })
      this.setData({
        items: [1, 2, 3].map((i) => i + this.data.times * 3),
        refreshing: false,
      })
    }, 800)
  },
})
```

## カスタムヘッダー

`head` の名前付きスロットがデフォルトの文案ヒントを差し替えます：

```xml
<lh-pull-refresh model-value="{{refreshing}}">
  <view slot="head"><text>引っ張って更新</text></view>
  <view>内容</view>
</lh-pull-refresh>
```

## 無効化

```xml
<lh-pull-refresh model-value="{{false}}" disabled="{{true}}" />
```

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| model-value | リフレッシュ中（制御） | `boolean` | `false` |
| head-height | ヘッダーの高さ / トリガーの閾値 px（refresher-threshold にマッピング） | `number` | `50` |
| pulling-text | プル中のヒント（未渡し時は言語パーツの pullRefresh.pulling を使用） | `string` | `''` |
| loosing-text | 離すときのヒント（未渡し時は言語パーツの pullRefresh.loosing を使用） | `string` | `''` |
| loading-text | リフレッシュ中のヒント（未渡し時は言語パーツの pullRefresh.loading を使用） | `string` | `''` |
| success-text | 成功のヒント（未渡し時は言語パーツの pullRefresh.success を使用） | `string` | `''` |
| disabled | プルダウンを無効化（refresher-enabled=false） | `boolean` | `false` |
| aria-label | アクセシビリティ名 | `string` | `''` |

## Events

| イベント | 説明 | detail |
| --- | --- | --- |
| input | リフレッシュ状態の変化（トリガー時に true を書き戻し。v-model パス） | `{ value }` |
| refresh | 最上部到達でリフレッシュを発火（使用側はデータ取得後に model-value=false を設定） | — |

## Slots

| 名称 | 説明 |
| --- | --- |
| default | ページの内容 |
| head | カスタムヘッダー |

## アクセシビリティ

ルートノードの `aria-busy` がリフレッシュ中を反映します。`aria-label` は
未渡し時は空です。
