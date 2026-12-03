# Upload アップロード

ファイルのアップロード：トリガー領域のタップでネイティブの選択を起動します
（`wx.chooseMedia` は存在性の守衛を持ち、旧い基本ライブラリでは
`chooseImage` / `chooseVideo` にフォールバック）。ファイルリストは自前で
描画します（名前 / サイズ / プログレスバー / 状態 / 削除）。accept の正規化、
サイズ / 数量 / 型のチェックはすべて share core の純関数を利用します。

<div class="sim-frame">
  <div class="lh-upload">
    <div class="lh-upload__trigger">
      <span class="lh-button lh-button--primary lh-button--medium">タップしてアップロード</span>
      <div class="lh-upload__hint">アップロード可能なのは image/* ファイルのみで、5MB を超えないものです</div>
    </div>
    <div class="lh-upload__list">
      <div class="lh-upload__file lh-upload__file--success">
        <span class="lh-upload__file-name">サンプル画像.png</span>
        <span class="lh-upload__file-size">128KB</span>
        <span class="lh-upload__file-remove">×</span>
      </div>
      <div class="lh-upload__file">
        <span class="lh-upload__file-name">アップロード中.mp4</span>
        <div class="lh-upload__progress">
          <div class="lh-upload__progress-bar" style="width: 62%;"></div>
        </div>
        <span class="lh-upload__file-remove">×</span>
      </div>
      <div class="lh-upload__file lh-upload__file--fail">
        <span class="lh-upload__file-name">巨大ファイル.mov</span>
        <span class="lh-upload__file-error">ファイルがサイズ上限を超えています</span>
        <span class="lh-upload__file-remove">×</span>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">実機描画ではありません · 実際の表示は開発者ツールのプレビューを参照してください</p>

## 基本的な使い方

```xml
<lh-upload accept="{{['image/*']}}" multiple="{{true}}" max-count="{{3}}" bind:change="onChange"></lh-upload>
```

```ts
Page({
  onChange(event: { detail?: { files?: unknown[] } }) {
    console.log('files', event.detail?.files)
  },
})
```

`action` が空でない場合、内蔵の `wx.uploadFile` を利用します（multipart、
進捗は `onProgressUpdate` で駆動）。空の場合は `change` のみ発火し、
使用側が各自にアップロードします。

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| multiple | 複数選択 | boolean | `false` |
| disabled | 無効 | boolean | `false` |
| accept | 受け入れる型（`.png` / `image/*` / `image/png`） | array | `[]` |
| max-size | サイズの上限（バイト） | number | `5242880` |
| max-count | 数量の上限（0 は無制限） | number | `0` |
| action | アップロード先のアドレス（空の場合は使用側が各自にアップロード） | string | `''` |
| name | ファイルのフォームフィールド名 | string | `file` |
| header | 追加のリクエストヘッダー | object | `null` |
| form-data | 追加のフォームフィールド | object | `null` |

## Events

| イベント | 説明 | コールバック引数 |
| --- | --- | --- |
| change | ファイルリストの変化 | `{ files }` |
| success | 単一ファイルのアップロード成功 | `{ file }` |
| error | 単一ファイルのアップロード失敗 | `{ file, reason }` |
| remove | ファイルの削除 | `{ uid }` |

## プラットフォームメモ

- `drag` のドラッグ & ドロップは接入しません（MP に HTML5 ドラッグなし）。
  uniapp 端の `request` 関数 prop は properties を跨いで渡せないため
  （WXML のデータバインディングは単純データしかサポートしない）、`action` /
  `name` / `header` / `form-data` の宣明的な props で内蔵アップロードを駆動します
- ドメインのホワイトリスト：`action` の対象ドメインは微信公衆プラットフォーム
  「サーバードメイン」の uploadFile 合法ドメインに登録されている必要があります。
  さもなくば実機でのリクエストが遮断されます。メディア以外の accept ルールは
  最も近いメディア型にマッピングされた後、share の `isFileRejected` で拒否
  されます。文案は固定の中国語です
