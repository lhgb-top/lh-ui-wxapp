# InputTag タグ入力

タグ形式で一組のテキストを入力します。送信 / 全削除は share core の純関数
（`insertInputTag` / `removeInputTag` / `getInputTagClassNames` が真源）を使用します。

<div class="sim-frame">
  <div class="lh-input-tag">
    <span class="lh-input-tag__tag"><span class="lh-input-tag__tag-text">水墨</span><span class="lh-input-tag__tag-close">✕</span></span>
    <span class="lh-input-tag__tag"><span class="lh-input-tag__tag-text">丹青</span><span class="lh-input-tag__tag-close">✕</span></span>
    <input class="lh-input-tag__input" placeholder="入力後、キーボードの完了キーを押してください">
  </div>
</div>
<p class="sim-note">実機描画ではありません · 実際の表示は開発者ツールのプレビューを参照してください</p>

## 基本的な使い方

```xml
<lh-input-tag
  model-value="{{tags}}"
  placeholder="入力後、キーボードの完了キーを押してください"
  bind:change="onChange"
  bind:add="onAdd"
  bind:remove="onRemove"
></lh-input-tag>
```

```ts
Page({
  data: { tags: ['水墨'] },
  onChange(event: { detail?: { value?: string[] } }) {
    this.setData({ tags: event.detail?.value ?? [] })
  },
})
```

## トリガーキー

`trigger` で送信方法を指定します：`enter`（デフォルト、ソフトキーボードの完了キー）、
`comma`（カンマを入力すると送信）、`space`（スペースを入力すると送信）：

```xml
<lh-input-tag trigger="comma" placeholder="入力後にカンマを入力"></lh-input-tag>
<lh-input-tag trigger="space" placeholder="入力後にスペースを入力"></lh-input-tag>
```

## 上限 / 重複 / 読み取り専用 / 無効化

```xml
<lh-input-tag max="{{3}}" placeholder="最大 3 つのタグ"></lh-input-tag>
<lh-input-tag allow-duplicate="{{true}}"></lh-input-tag>
<lh-input-tag model-value="{{['読み取り専用項目']}}" readonly="{{true}}"></lh-input-tag>
<lh-input-tag model-value="{{['無効な項目']}}" disabled="{{true}}"></lh-input-tag>
```

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| model-value | 現在のタグ | string[] | `[]` |
| trigger | 送信トリガーキー `enter` / `comma` / `space` | string | `enter` |
| placeholder | プレースホルダー | string | `''` |
| max | タグ上限（正でない数は制限なし） | number | `0` |
| allow-duplicate | 重複タグを許可 | boolean | `false` |
| readonly | 読み取り専用（入力フィールドと閉じるボタンをレンダリングしない） | boolean | `false` |
| disabled | 無効化 | boolean | `false` |

## Events

| イベント | 説明 | コールバック引数 |
| --- | --- | --- |
| update:model-value | タグの変化 | `{ value }` |
| change | タグの変化 | `{ value }` |
| add | 単一タグの送信 | `{ tag }` |
| remove | 単一タグの削除 | `{ tag }` |

## プラットフォームメモ

- キーボードナビゲーション / backspace による末尾タグの削除は組み込みません：MP の
  `<input>` にキーイベントがなく、enter は `bindconfirm`（ソフトキーボードの完了キー）、
  comma / space は入力値の末尾文字による判定となります。タグの削除は `__tag-close` の
  クリックで行います
- トランジションアニメーションはバインドせず、aria 属性は組み込みません
  （MP のアクセシビリティ属性チャネル）
