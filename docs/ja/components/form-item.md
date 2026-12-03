# FormItem フォーム項目

フォームの最小単位：ラベル（必須アスタリスク付き）+ コンテンツ領域 + エラー文案です。
コンテキストは親の `lh-form` から relations 経由で伝達され（ラベル位置 / ラベルスタイル /
model）、自身の `rules` は form レベルの rules とマージされた上で share の
`validateFormField` に渡されます。

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 18px;">
    <div class="lh-form-item">
      <label class="lh-form-item__label">名称<span class="lh-form-item__required"> *</span></label>
      <div class="lh-form-item__content">
        <div class="lh-input"><span class="lh-input__label lh-input__label--float">名称</span><input class="lh-input__inner" style="width: 100%;" value="lh-ui"></div>
      </div>
    </div>
    <div class="lh-form-item">
      <label class="lh-form-item__label">メールアドレス<span class="lh-form-item__required"> *</span></label>
      <div class="lh-form-item__content">
        <div class="lh-input"><span class="lh-input__label">メールアドレス</span><input class="lh-input__inner" style="width: 100%;" value="not-an-email"></div>
      </div>
      <div class="lh-form-item__error">メールアドレスの形式が正しくありません</div>
    </div>
  </div>
</div>
<p class="sim-note">実機描画ではありません · 実際の表示は開発者ツールのプレビューを参照してください</p>

## 基本的な使い方

```xml
<lh-form model="{{model}}" rules="{{rules}}">
  <lh-form-item label="名称" prop="name">
    <lh-input value="{{model.name}}"></lh-input>
  </lh-form-item>
</lh-form>
```

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| prop | フィールド名（form の model / rules の key と対応） | string | `''` |
| label | ラベル文案 | string | `''` |
| required | 必須アスタリスク（未指定時は rules の required から推論） | boolean \| string | `''` |
| rules | 本項目のバリデーションルール（form の rules とマージ、自身を優先） | array | `[]` |

## プラットフォームメモ

- エラー文案は form の `validate` のブロードキャストで発生し、form-item 自身は独立した
  バリデーション入口を提供しません
