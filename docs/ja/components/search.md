# Search 検索

検索ボックス：input の検索セマンティクスのシェル（形状 + 検索キー + キャンセル）。デバウンストリガー（ウィンドウ内の複数回入力を 1 回の `modelValue` 書き込みにマージ）、クラス名とクリア表示制御はすべて `@lh-ui/share/lib/core/search/logic` の純ロジックを利用します。入力はネイティブ input（`confirm-type="search"`、`bindconfirm` を `search` イベントにマッピング）。

<div class="sim-frame">
  <div style="display: flex; align-items: center; gap: 4px; height: 32px; padding: 0 12px; border: 1px solid #D8D3CC; border-radius: 999px; background: #FAF6F0; font-size: 14px; color: #2C2C2C;">
    <span style="color: #8A8A8A;">⌕</span>
    <span style="flex: 1; color: #B0B0B0;">キーワードを入力</span>
  </div>
</div>
<p class="sim-note">実機描画ではありません · 実際の表示は開発者ツールのプレビューを参照してください</p>

> **プラットフォーム差異（登録）**：検索キーはネイティブ input の `confirm-type="search"` + `bindconfirm` で処理します（web の 3 端は Enter キー）。読み取り専用 / 無効状態でもクリアボタンは表示されません（純関数の導出結果で統一）。

## 基本的な使い方

```xml
<lh-search
  model-value="{{value}}"
  placeholder="キーワードを入力"
  aria-label="商品を検索"
  bindinput="onInput"
  bindsearch="onSearch"
  bindclear="onClear"
/>
```

```ts
Page({
  data: { value: '', times: 0 },
  onInput(event: { detail?: { value?: string } }) {
    this.setData({ value: event.detail?.value ?? '' })
  },
  onSearch(event: { detail?: { value?: string } }) {
    this.setData({ times: this.data.times + 1 })
  },
})
```

## 角の形状とキャンセルボタン

```xml
<lh-search model-value="{{value}}" shape="square" cancel-text="キャンセル" bindcancel="onCancel" />
```

`cancel-text` に空でない文字列を渡すとキャンセルボタンが描画されます（タップで `cancel` イベントを発火）。

## 無効化と読み取り専用

```xml
<lh-search model-value="固定テキスト" disabled="{{true}}" />
<lh-search model-value="読み取り専用テキスト" readonly="{{true}}" />
```

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| model-value | 検索ワード（受控） | `string` | `''` |
| placeholder | プレースホルダーテキスト | `string` | `''` |
| shape | 形状 | `"round" \| "square"` | `'round'` |
| clearable | 値があるときクリアボタンを表示 | `boolean` | `true` |
| disabled | 無効化 | `boolean` | `false` |
| readonly | 読み取り専用（フォーカス可能、入力不可） | `boolean` | `false` |
| max-length | 最大入力長（0 = 切り詰めない） | `number` | `0` |
| cancel-text | キャンセルボタンのテキスト（未指定 / 空文字 = 描画しない） | `string` | `''` |
| aria-label | アクセシビリティ名（未指定時は placeholder / 値でフォールバック） | `string` | `''` |

## Events

| イベント | 説明 | コールバック引数 |
| --- | --- | --- |
| input | 検索ワードの変化（デバウンスマージ後に書き戻し、v-model パス） | `{ value }` |
| search | 検索を送信（ネイティブ input confirm-type=search） | `{ value }` |
| cancel | キャンセルボタンのタップ | — |
| clear | クリアボタンのタップ（クリア後に空文字を書き戻し） | — |
| focus | フォーカス | — |
| blur | フォーカスが外れる（外れる前にデバウンスの保留値をフラッシュ） | — |

## アクセシビリティ

ルートノードは `aria-role="searchbox"`。`aria-label` が未指定の時は `aria-label > placeholder > 値` の順でフォールバックします。クリアボタンには独立した `aria-label="クリア"` が付きます。
