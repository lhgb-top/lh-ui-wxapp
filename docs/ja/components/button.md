# Button ボタン

よく使う操作ボタンです。ネイティブの `<button>` タグによりフォーム送信と WeChat の
オープン能力を保持します。

<div class="sim-frame">
  <div style="display: flex; gap: 8px; flex-wrap: wrap; align-items: center;">
    <button class="lh-button lh-button--primary lh-button--medium">メインボタン</button>
    <button class="lh-button lh-button--success lh-button--medium">成功</button>
    <button class="lh-button lh-button--warning lh-button--medium">警告</button>
    <button class="lh-button lh-button--danger lh-button--medium">危険</button>
    <button class="lh-button lh-button--default lh-button--medium">デフォルトボタン</button>
  </div>
</div>
<p class="sim-note">実機描画ではありません · 実際の表示は開発者ツールのプレビューを参照してください</p>

## 基本的な使い方

```xml
<lh-button type="primary">主要按钮</lh-button>
<lh-button type="success">成功</lh-button>
<lh-button type="warning">警告</lh-button>
<lh-button type="danger">危险</lh-button>
```

## 無効化と読み込み中

```xml
<lh-button disabled>禁用</lh-button>
<lh-button loading>加载中</lh-button>
```

## ブロック / 角丸 / 円形 / アウトライン

```xml
<lh-button block>块级按钮</lh-button>
<lh-button round>圆角</lh-button>
<lh-button circle>圆</lh-button>
<lh-button plain>朴素</lh-button>
```

## WeChat オープン能力

`open-type` は内蔵の `<button>` にそのまま渡されます（getUserInfo / getPhoneNumber / share など）。
コールバックは `bind:opentypeevent` で生の detail を受け取ります：

```xml
<lh-button open-type="getuserinfo" bind:opentypeevent="onOpenType">获取用户信息</lh-button>
```

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| type | タイプ（default / primary / success / warning / danger / info） | string | `default` |
| size | サイズ（mini / small / medium / large / x-large） | string | グローバル設定または `medium` |
| plain | アウトラインボタン | boolean | `false` |
| block | ブロックレイアウト | boolean | `false` |
| round | 角丸 | boolean | `false` |
| circle | 円形 | boolean | `false` |
| loading | 読み込み中 | boolean | `false` |
| disabled | 無効化 | boolean | `false` |
| open-type | WeChat オープン能力（内蔵 button にそのまま渡す） | string | — |

## Slots

| スロット | 説明 |
| --- | --- |
| default | ボタンの内容（文案） |

## Events

| イベント | 説明 | コールバック引数 |
| --- | --- | --- |
| bind:click | クリック（無効化 / 読み込み中は発火しない） | — |
| bind:opentypeevent | WeChat オープン能力のコールバック | ネイティブイベント detail |
