# RadioGroup ラジオグループ

ラジオのグループ化コンテナ：グループ内で現在の選択値（制御された
`model-value`）を管理します。子項目のタップは WeChat ネイティブの
relations でグループに toggle として報告され、グループが選択状態 /
グループレベルの無効化 / グループレベルのサイズを一括して配信します。
グループラベルを書かない場合、`lh-radio` の「page 層からの model-value 透過」
使い方は完全にそのままです。

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 10px;">
    <label style="display: flex; align-items: center; gap: 8px;">
      <span class="lh-radio lh-radio--primary lh-radio--checked"><span class="lh-radio__box"></span></span>
      <span class="lh-radio__label" style="font-size: 14px;">水墨（現在選択中）</span>
    </label>
    <label style="display: flex; align-items: center; gap: 8px;">
      <span class="lh-radio lh-radio--primary"><span class="lh-radio__box"></span></span>
      <span class="lh-radio__label" style="font-size: 14px;">丹青</span>
    </label>
    <label style="display: flex; align-items: center; gap: 8px; opacity: 0.5;">
      <span class="lh-radio lh-radio--primary lh-radio--disabled"><span class="lh-radio__box"></span></span>
      <span class="lh-radio__label" style="font-size: 14px;">グループレベルの無効化項目</span>
    </label>
  </div>
</div>
<p class="sim-note">実機描画ではありません · 実際の表示は開発者ツールのプレビューを参照してください</p>

## 基本的な使い方

```xml
<view class="demo-note">現在の値：{{picked}}</view>
<lh-radio-group model-value="{{picked}}" bind:change="onChange">
  <lh-radio label="水墨" value="ink"></lh-radio>
  <lh-radio label="丹青" value="danqing"></lh-radio>
  <lh-radio label="写意（無効）" value="xieyi" disabled></lh-radio>
</lh-radio-group>
```

```ts
Page({
  data: { picked: 'ink' },
  onChange(event: { detail?: { value?: unknown } }) {
    this.setData({ picked: event.detail?.value })
  },
})
```

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| model-value | 現在の選択値（制御） | `unknown` | `undefined` |
| disabled | グループレベルの無効化（子項目に重ね適用） | `boolean` | `false` |
| size | グループレベルのサイズ（`small` / `medium` / `large`） | `string` | `'medium'` |
| name | ネイティブフォーム名（契約上のプレースホルダー） | `string` | `''` |

## Events

| イベント | 説明 | detail |
| --- | --- | --- |
| change | 選択値の変化（同一項目の繰り返しタップでは発火しない） | `{ value }` |

## アクセシビリティ

- グループの外殻は `aria-role="radiogroup"`。選択マークは `.lh-radio__box::after`
  疑似要素で描画されます

## relations プロトコル（端末実装の登録）

lh-checkbox-group と同構造です：グループは descendant、子項目は ancestor を宣言し、
子項目は attached 時に逆引きして初期状態を取得、グループは linked 時に配信します
（冪等）。選択判定の真源は share core（`isRadioChecked`、Object.is による比較）です。
