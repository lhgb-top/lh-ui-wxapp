# Mentions メンション

@ メンション入力フィールド：メンションコンテキスト / 候補フィルタ / 選択の書き戻しは
すべて share core の純関数（`getMentionContext` / `insertMention` /
`filterMentionOptions` が真源）を利用します。

<div class="sim-frame">
  <div class="lh-mentions">
    <input class="lh-mentions__inner" value=" @張三 さんにレビューをお願いします">
  </div>
  <div style="height: 8px;"></div>
  <div class="lh-mentions__dropdown" style="position: static; visibility: visible; max-width: 320px;">
    <div class="lh-mentions__option">張三</div>
    <div class="lh-mentions__option lh-mentions__option--selected">李四</div>
    <div class="lh-mentions__option lh-mentions__option--disabled" style="opacity: 0.5;">趙六（無効）</div>
  </div>
</div>
<p class="sim-note">実機描画ではありません · 実際の表示は開発者ツールのプレビューを参照してください</p>

## 基本的な使い方

```xml
<lh-mentions
  model-value="{{text}}"
  options="{{members}}"
  placeholder="@ を入力してメンバーリストを表示"
  bind:change="onChange"
  bind:select="onSelect"
></lh-mentions>
```

```ts
Page({
  data: {
    text: '',
    members: [
      { label: '張三', value: 'zhangsan' },
      { label: '李四', value: 'lisi' },
    ],
  },
  onChange(event: { detail?: { value?: string } }) {
    this.setData({ text: event.detail?.value ?? '' })
  },
  onSelect(event: { detail?: { option?: { label?: string; value?: string } } }) {
    console.log('选中：', event.detail?.option)
  },
})
```

テキストの末尾で `@` を入力すると候補パネルが表示され、続けて入力すると候補が
フィルタされます。share 契約：書き戻されるテキストは `prefix + label + 空白`
（人可読な `@張三`）で、機械識別子である `value` は `select` イベント経由で
渡されます。

## 複数行

`multiline` を有効にすると入力フィールドが textarea 形態になります：

```xml
<lh-mentions multiline="{{true}}" options="{{members}}"></lh-mentions>
```

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| model-value | 現在のテキスト（@ 断片を含む） | string | `''` |
| options | 候補メンバー（label は表示と書き戻し、value は機械識別子。disabled 可） | array | `[]` |
| prefix | トリガー文字 | string | `@` |
| placeholder | プレースホルダー | string | `''` |
| disabled | 無効化 | boolean | `false` |
| multiline | 複数行（textarea 形態） | boolean | `false` |

## Events

| イベント | 説明 | コールバック引数 |
| --- | --- | --- |
| update:model-value | テキスト変化 | `{ value }` |
| change | テキスト変化 | `{ value }` |
| select | 候補メンバーの選択 | `{ option }` |
| visible-change | パネルの表示 / 非表示 | `{ visible }` |

## プラットフォームメモ

- カーソル位置は読み取れません：MP の `<input>` の bindinput にはカーソル位置が
  付随しないため、一律にテキスト末尾をカーソルとみなします——「テキスト末尾での @ トリガー」
  の形態のみサポートし、カーソル中間位置での @ トリガーはサポートしません
  （uniapp MP ブランチと同一口径）
- キーボードナビゲーションは接入しません（MP にキーボードイベントなし）。aria 属性は
  接入しません（MP にアクセシビリティ属性のチャンネルなし）
- ページ内の透明マスク `__mask` と候補リストのスクロールコンテナ `__options` は
  ビルド期パッチです（uniapp では SFC のインラインスタイルに書かれています、
  AGENTS.md の赤線 2 登録を参照）
