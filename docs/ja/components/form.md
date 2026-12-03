# Form フォーム

コンテナコンポーネント：`lh-form-item` を包み込み、ラベルの整列 / バリデーションの
コンテキストを提供します。バリデーションルールは share の `validateFormField` 純関数を
使用します。フォームフィールドの連動は relations レジストリ経由で伝達され、
provide/inject は不要です。

<div class="sim-frame">
  <div class="lh-form" style="display: flex; flex-direction: column; gap: 18px;">
    <div class="lh-form-item">
      <label class="lh-form-item__label">名称</label>
      <div class="lh-form-item__content">
        <div class="lh-input"><span class="lh-input__label lh-input__label--float">名称</span><input class="lh-input__inner" style="width: 100%;" value="lh-ui"></div>
      </div>
    </div>
    <div class="lh-form-item">
      <label class="lh-form-item__label">数量</label>
      <div class="lh-form-item__content">
        <div class="lh-input-number">
          <span class="lh-input-number__decrease">−</span>
          <input class="lh-input-number__input" value="3">
          <span class="lh-input-number__increase">+</span>
        </div>
      </div>
    </div>
    <div class="lh-form-item">
      <label class="lh-form-item__label">備考</label>
      <div class="lh-form-item__content">
        <div class="lh-input"><span class="lh-input__label">備考</span><input class="lh-input__inner" style="width: 100%;" placeholder="任意"></div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">実機描画ではありません · 実際の表示は開発者ツールのプレビューを参照してください</p>

## 基本的な使い方

```xml
<lh-form id="form" model="{{model}}" rules="{{rules}}" label-width="80px">
  <lh-form-item label="名称" prop="name">
    <lh-input value="{{model.name}}" bindinput="onNameInput"></lh-input>
  </lh-form-item>
  <lh-form-item label="数量">
    <lh-input-number model-value="{{model.count}}" bind:change="onCountChange"></lh-input-number>
  </lh-form-item>
  <lh-form-item>
    <lh-button type="primary" bind:click="onSubmit">送信</lh-button>
  </lh-form-item>
</lh-form>
```

```ts
Page({
  data: {
    model: { name: '', count: 1 },
    rules: { name: [{ required: true, message: '名称を入力してください', trigger: 'blur' }] },
  },
  onSubmit() {
    const form = this.selectComponent('#form')
    form.validate()
      .then(() => wx.showToast({ title: '検証に成功しました', icon: 'success' }))
      .catch(() => wx.showToast({ title: '検証に失敗しました', icon: 'none' }))
  },
})
```

メソッドは `selectComponent` 経由で公開されます：`validate()` / `validateField(prop)` /
`resetFields()` / `resetField(prop)` / `collectErrors()`。

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| model | フォームデータオブジェクト（form-item の prop と連動して検証） | object | `{}` |
| rules | バリデーションルール（key は prop 名） | object | `{}` |
| label-position | ラベル位置 `right` / `left` / `top` | string | `right` |
| label-width | ラベル幅（数値は px に変換） | string \| number | `''` |
| inline | インラインフォーム | boolean | `false` |

## プラットフォームメモ

- uniapp と位置を合わせます：バリデーションはすべて share core の純関数を使用し、
  本リポジトリにはコピーを持ちません
- イベントは外部に発火しません：バリデーション結果は form-item の `__error` ビューが担います
