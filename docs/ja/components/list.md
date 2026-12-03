# List リスト

ボトム到達時の自動読み込み（ページネーションストリーム）：`scroll-view` で駆動し
（`scroll-y` + `lower-threshold` + `bindscrolltolower`）、状態機械とボトム到達ゲートは
`@lh-ui/share/lib/core/list/logic` を消費します。loading インジケーターは
`lh-spinner` を内包し、finished / error の文案は share 言語パーツを利用します。

<div class="sim-frame">
  <div style="height: 160px; overflow-y: auto; border: 1px solid #e5e6eb; border-radius: 8px;">
    <div style="min-height: 48px; padding: 0 16px; display: flex; align-items: center; border-bottom: 1px solid #e5e6eb;">山水 1 件目</div>
    <div style="min-height: 48px; padding: 0 16px; display: flex; align-items: center; border-bottom: 1px solid #e5e6eb;">花鳥 2 件目</div>
    <div style="min-height: 48px; padding: 0 16px; display: flex; align-items: center; border-bottom: 1px solid #e5e6eb;">人物 3 件目</div>
    <div style="min-height: 48px; padding: 0 16px; display: flex; align-items: center; color: #86909c;">これ以上ありません</div>
  </div>
</div>
<p class="sim-note">実機描画ではありません · 実際の表示は開発者ツールのプレビューを参照してください</p>

> **プラットフォーム差異（登録）**：スクロールの受け皿はコンポーネント自身がレンダリングする
> `scroll-view` です（`height` prop でコンテナの高さを指定します）。ページレベルのスクロール
> シーンでは使用側のページ `onReachBottom` で自行に駆動します（コンポーネントは制御されて
> 動作します）。`empty-text` / empty スロットは内容の件数が取得できないため（小プログラムの
> ランタイムではデフォルトスロットの子ノード一覧を取れない）本端では効きません。空状態が必要な
> 場合は `finished` + 自前でレンダリングした `lh-empty` を使ってください。

## 基本的な使い方

```xml
<lh-list
  height="{{240}}"
  loading="{{loading}}"
  finished="{{finished}}"
  error="{{error}}"
  bindload="onLoadMore"
>
  <view wx:for="{{items}}" wx:key="*this" class="row">
    <text>{{item}}</text>
  </view>
</lh-list>
```

```ts
Page({
  data: { items: ['山水 1 件目', '花鳥 2 件目'], loading: false, finished: false, error: false },
  onLoadMore() {
    if (this.data.loading || this.data.finished || this.data.error) return
    this.setData({ loading: true })
    setTimeout(() => {
      // データ取得成功：項目を追加して loading=false。すべて取得し終えたら finished=true、失敗時は error=true
      this.setData({ items: this.data.items.concat(['人物 3 件目']), loading: false })
    }, 800)
  },
})
```

## 失敗時のリトライ

`error` 状態では底部に「読み込み失敗、タップして再試行」とレンダリングされ、タップすると
コンポーネントが `update:error` を書き戻し、再度 `load` を発火します
（使用側がデータを取得します）。

```xml
<lh-list height="{{200}}" error="{{error}}" bindload="onLoadMore">
  <view wx:for="{{items}}" wx:key="*this" class="row"><text>{{item}}</text></view>
</lh-list>
```

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| loading | 読み込み中（底部に loading スロットをレンダリング、期間中はボトム到達を繰り返さない） | `boolean` | `false` |
| finished | すべて読み込み完了（底部に「これ以上ありません」をレンダリング、ボトム到達監視を停止） | `boolean` | `false` |
| error | 読み込み失敗（底部にリトライ入口をレンダリング、タップで再度 load を発火） | `boolean` | `false` |
| offset | ボトム到達の遊び代 px（scroll-view の lower-threshold にマッピング） | `number` | `100` |
| immediate-check | マウント直後に一度チェック（初画面でボトム到達なら直接 load を発火） | `boolean` | `true` |
| height | スクロールコンテナの高さ px（0 = 設定せず、使用側のコンテナ制約に委ねる） | `number` | `0` |
| empty-text | 空状態の文案（本端では効きません、契約上のプレースホルダーのみ） | `string` | — |
| aria-label | アクセシビリティ名 | `string` | — |

## Events

| イベント | 説明 | detail |
| --- | --- | --- |
| load | ボトム到達（またはマウント直後チェックの命中）：使用側はデータ取得後に loading/finished/error を更新 | — |
| update:error | error 状態でリトライをタップした際に書き戻し（`{ value: false }`） | `{ value }` |

## Slots

| 名称 | 説明 |
| --- | --- |
| default（デフォルト） | リスト項目の内容 |
| loading | 読み込み中のヒント（デフォルトは `lh-spinner`） |
| finished | 最下部のヒント（デフォルト「これ以上ありません」は言語パーツ経由） |
| error | 失敗のヒント（デフォルト「読み込み失敗、タップして再試行」、タップで再度 load を発火） |

## アクセシビリティ

ルートノードは `aria-role="feed"`。`aria-label` が未渡しの場合は share core の
`getListAria` が状態に応じてフォールバックの読み上げを生成します（読み込み中 / 最下部 / 失敗リトライ）。
