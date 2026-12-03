# Checkbox チェックボックス

自前描画のビュー形式（コンポーネントの見た目は各端末で共通）、チェックマークは iconfont を使用します。

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 12px;">
    <label style="display: flex; align-items: center; gap: 8px;">
      <span class="lh-checkbox lh-checkbox--checked"><span class="lh-checkbox__box"></span></span>
      <span class="lh-checkbox__label" style="font-size: 14px;">チェック済み</span>
    </label>
    <label style="display: flex; align-items: center; gap: 8px;">
      <span class="lh-checkbox"><span class="lh-checkbox__box"></span></span>
      <span class="lh-checkbox__label" style="font-size: 14px;">未チェック</span>
    </label>
    <label style="display: flex; align-items: center; gap: 8px; opacity: 0.5;">
      <span class="lh-checkbox lh-checkbox--disabled"><span class="lh-checkbox__box"></span></span>
      <span class="lh-checkbox__label" style="font-size: 14px;">無効</span>
    </label>
  </div>
</div>
<p class="sim-note">実機描画ではありません · 実際の表示は開発者ツールのプレビューを参照してください</p>

## 基本的な使い方（単項目の制御）

```xml
<lh-checkbox label="利用規約に同意する" checked="{{checked}}" bind:change="onChange"></lh-checkbox>
```

```ts
Page({
  data: { checked: false },
  onChange(event: { detail?: { checked?: boolean } }) {
    this.setData({ checked: event.detail?.checked ?? false })
  },
})
```

## リストの複数選択（コレクションを自前で保守）

```xml
<lh-checkbox
  wx:for="{{options}}"
  wx:key="value"
  label="{{item.label}}"
  value="{{item.value}}"
  checked="{{selected.includes(item.value)}}"
  data-value="{{item.value}}"
  bind:change="onItemChange"
></lh-checkbox>
```

```ts
Page({
  data: {
    options: [{ label: 'A', value: 'a' }, { label: 'B', value: 'b' }],
    selected: ['a'] as string[],
  },
  onItemChange(event) {
    const { checked } = event.detail
    const value = event.currentTarget.dataset.value
    const next = checked
      ? [...this.data.selected, value]
      : this.data.selected.filter((v) => v !== value)
    this.setData({ selected: next })
  },
})
```

> P1 でコレクションのセマンティクスをホストする `lh-checkbox-group` コンポーネントが提供される予定です（各端末の form コンポーネントと整合）。

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| value | この項目の値（コレクションモードで収集） | any | — |
| label | ラベル文案 | string | — |
| disabled | 無効 | boolean | `false` |
| checked | 制御された選択状態 | boolean | `false` |
| indeterminate | 不確定状態（`--indeterminate` 修飾クラス、全選択ボックスのユースケース。checked より描画を優先） | boolean | `false` |

## Slots

| スロット | 説明 |
| --- | --- |
| default | ラベル文案のフォールバック（label prop が優先、両方を同時に指定した場合は label の後に連結） |

## Events

| イベント | 説明 | コールバック引数 |
| --- | --- | --- |
| bind:change | 切替 | `{ checked, value }` |
