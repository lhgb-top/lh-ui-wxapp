# Input 入力フィールド

浮动 label付きの入力フィールド（インタラクションは Material 3 の floating label に
一致、各端の挙動を統一）。

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 20px;">
    <div class="lh-input">
      <span class="lh-input__label lh-input__label--float">ユーザー名</span>
      <input class="lh-input__inner" style="width: 100%;" placeholder="ユーザー名を入力してください">
    </div>
    <div class="lh-input lh-input--disabled">
      <span class="lh-input__label">備考</span>
      <input class="lh-input__inner" style="width: 100%;" placeholder="無効状態" disabled>
    </div>
  </div>
</div>
<p class="sim-note">実機描画ではありません · 実際の表示は開発者ツールのプレビューを参照してください</p>

## 基本的な使い方

```xml
<lh-input label="ユーザー名" placeholder="ユーザー名を入力してください" value="{{value}}" bind:input="onInput"></lh-input>
```

制御用法：`bind:input` のコールバックで value を書き戻します（vue3 の v-model の
セマンティクスと一致）：

```ts
Page({
  data: { value: '' },
  onInput(event: { detail?: { value?: string } }) {
    this.setData({ value: event.detail?.value ?? '' })
  },
})
```

## label の位置

```xml
<lh-input label="メールアドレス" label-position="top"></lh-input>
<lh-input label="確認コード" label-position="left"></lh-input>
```

`float`（デフォルト、浮动）/ `top` / `left` / `right` / `bottom` をサポートします。

## 文字数カウント

```xml
<lh-input label="備考" maxlength="{{20}}" show-word-limit></lh-input>
```

## クリア可能 / 無効化 / パスワード

```xml
<lh-input label="検索" clearable></lh-input>
<lh-input label="パスワード" password></lh-input>
<lh-input label="読み取り専用" value="編集不可" disabled></lh-input>
```

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| value | 入力値（制御） | string | `''` |
| type | ネイティブ input のタイプ（text/number/idcard/digit） | string | `text` |
| size | サイズ | string | グローバル設定または `medium` |
| label | ラベル文案 | string | — |
| label-position | ラベルの位置 | string | `float` |
| placeholder | プレースホルダー文案 | string | — |
| password | パスワードモード | boolean | `false` |
| disabled | 無効化 | boolean | `false` |
| clearable | クリア可能 | boolean | `false` |
| show-word-limit | 文字数カウントを表示 | boolean | `false` |
| maxlength | 最大長（-1 は無制限） | number | — |
| minlength | 最小長（カウント表示用） | number | — |

## Events

| イベント | 説明 | コールバック引数 |
| --- | --- | --- |
| bind:input | 入力 | `{ value }` |
| bind:change | 値の変化（input と同じ） | `{ value }` |
| bind:focus | フォーカス | — |
| bind:blur | フォーカスを外す | — |
| bind:clear | クリアボタンのクリック | — |
