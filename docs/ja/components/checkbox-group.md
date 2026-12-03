# CheckboxGroup チェックボックスグループ

チェックボックスのグループ化コンテナ：グループ内で選択値のコレクション（制御された
`model-value`）を管理します。子項目のタップは WeChat ネイティブの relations で
グループに toggle として報告され、グループが選択状態 / グループレベルの無効化 /
グループレベルのサイズを一括して配信します——page 層で values 配列を手作業で
保守する必要はありません。グループラベルを書かない場合、`lh-checkbox` の
「単項目の制御」使い方は完全にそのままです。

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 10px;">
    <label style="display: flex; align-items: center; gap: 8px;">
      <span class="lh-checkbox lh-checkbox--checked"><span class="lh-checkbox__box"></span></span>
      <span class="lh-checkbox__label" style="font-size: 14px;">水墨（グループ内で選択）</span>
    </label>
    <label style="display: flex; align-items: center; gap: 8px;">
      <span class="lh-checkbox"><span class="lh-checkbox__box"></span></span>
      <span class="lh-checkbox__label" style="font-size: 14px;">丹青</span>
    </label>
    <label style="display: flex; align-items: center; gap: 8px; opacity: 0.5;">
      <span class="lh-checkbox lh-checkbox--disabled"><span class="lh-checkbox__box"></span></span>
      <span class="lh-checkbox__label" style="font-size: 14px;">グループレベルの無効化項目</span>
    </label>
  </div>
</div>
<p class="sim-note">実機描画ではありません · 実際の表示は開発者ツールのプレビューを参照してください</p>

## 基本的な使い方

```xml
<view class="demo-note">現在の値：{{values}}</view>
<lh-checkbox-group model-value="{{values}}" bind:change="onChange">
  <lh-checkbox label="水墨" value="ink"></lh-checkbox>
  <lh-checkbox label="丹青" value="danqing"></lh-checkbox>
  <lh-checkbox label="写意（無効）" value="xieyi" disabled></lh-checkbox>
</lh-checkbox-group>
```

```ts
Page({
  data: { values: ['ink'] },
  onChange(event: { detail?: { values?: unknown[] } }) {
    this.setData({ values: event.detail?.values ?? [] })
  },
})
```

外部から全体を代入（全選択 / 反転 / フォームの事前入力）する場合は `values` を直接
変更してください。グループが子項目へ同期配信します：

```ts
this.setData({ values: ['ink', 'danqing', 'gongbi', 'xieyi'] })
```

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| model-value | 選択値のコレクション（制御） | `unknown[]` | `[]` |
| disabled | グループレベルの無効化（子項目に重ね適用、子項目自身の disabled は引き続き単独で有効） | `boolean` | `false` |
| size | グループレベルのサイズ（`small` / `medium` / `large`） | `string` | `'medium'` |
| name | ネイティブフォーム名（契約上のプレースホルダー） | `string` | `''` |

## Events

| イベント | 説明 | detail |
| --- | --- | --- |
| change | 子項目のタップによるコレクションの変化 | `{ values }` |

## アクセシビリティ

- グループの外殻は `aria-role="group"`、子項目のチェックマークは `.lh-checkbox__box::after` 疑似要素で描画されます

## relations プロトコル（端末実装の登録）

- グループは `../lh-checkbox/lh-checkbox` の descendant 関連を宣言し、子項目は ancestor を宣言します
- 子項目は attached 時にグループを逆引きして初期状態を取得し、グループは linked 時に子項目へ配信します（二重のフォールバック、冪等）
- 選択コレクションの計算の真源は share core にあります（`toggleCheckboxValue` のイミュータブル更新）
