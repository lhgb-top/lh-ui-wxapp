# Card カード

情報を集約するカードコンテナ。タイトル、読み込み中のスケルトン、クリック状態をサポートします。

<div class="sim-frame">
  <div class="lh-card lh-card--shadow-always">
    <div class="lh-card__header">
      <span class="lh-card__title">山水小記</span>
    </div>
    <div class="lh-card__body" style="font-size: 13px;">蜉蝣を天地に寄せ、渺たり滄海の一粟。</div>
    <div class="lh-card__footer"></div>
  </div>
</div>
<p class="sim-note">実機描画ではありません · 実際の表示は開発者ツールのプレビューを参照してください</p>

## 基本的な使い方

```xml
<lh-card title="山水小记">
  <text>寄蜉蝣于天地，渺沧海之一粟。</text>
</lh-card>
```

## クリック可能と footer スロット

```xml
<lh-card title="可点击卡片" clickable bind:click="onCardTap">
  <text>点按整卡触发 click 事件。</text>
  <view slot="footer" style="display:flex;justify-content:flex-end;">
    <lh-tag size="small">footer 插槽</lh-tag>
  </view>
</lh-card>
```

```ts
Page({
  onCardTap() {
    console.log('card tapped')
  },
})
```

## 読み込み状態

`loading` のとき、内容領域は三行のスケルトンでプレースホルダー表示します
（share スタイルソースの光が流れるアニメーション）：

```xml
<lh-card title="加载中" loading></lh-card>
```

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| title | カードタイトル（header 名前付きスロットで追加コンテンツを組み合わせ可能） | string | — |
| shadow | 影の表示タイミング（always / hover / never、小プログラムに hover はなく、hover 段は always として描画） | string | `always` |
| clickable | カード全体をクリック可能（クリック時に click を発火） | boolean | `false` |
| loading | 読み込み状態：内容領域をスケルトンでプレースホルダー表示 | boolean | `false` |

## Slots

| スロット | 説明 |
| --- | --- |
| default | カードの内容 |
| extra | タイトル行の右側の追加領域（title と組み合わせて使用） |
| footer | カード下部の操作領域 |

## Events

| イベント | 説明 | コールバック引数 |
| --- | --- | --- |
| bind:click | カード全体のクリック（clickable のときのみ発火） | — |

## プラットフォームメモ

- `shadow=hover` 段は `always` として描画します（MP にホバーの意味論がなく、ホバー時の影を常時表示。
  `docs/guide/platform.md` のプラットフォーム機能マトリックスの登録と一致）。キーボードの意味論は
  非対応です
