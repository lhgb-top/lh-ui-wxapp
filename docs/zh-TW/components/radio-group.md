# RadioGroup 單選群組

單選分組容器：組內維護目前選取值（受控 `model-value`），子項點選經微信原生
relations 上報組 toggle，組再統一下發選取態 / 組級停用 / 組級尺寸。不寫分組標籤時，
`lh-radio` 的「page 層透傳 model-value」用法完全不變。

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 10px;">
    <label style="display: flex; align-items: center; gap: 8px;">
      <span class="lh-radio lh-radio--primary lh-radio--checked"><span class="lh-radio__box"></span></span>
      <span class="lh-radio__label" style="font-size: 14px;">水墨（目前選取）</span>
    </label>
    <label style="display: flex; align-items: center; gap: 8px;">
      <span class="lh-radio lh-radio--primary"><span class="lh-radio__box"></span></span>
      <span class="lh-radio__label" style="font-size: 14px;">丹青</span>
    </label>
    <label style="display: flex; align-items: center; gap: 8px; opacity: 0.5;">
      <span class="lh-radio lh-radio--primary lh-radio--disabled"><span class="lh-radio__box"></span></span>
      <span class="lh-radio__label" style="font-size: 14px;">組級停用項</span>
    </label>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

```xml
<view class="demo-note">当前值：{{picked}}</view>
<lh-radio-group model-value="{{picked}}" bind:change="onChange">
  <lh-radio label="水墨" value="ink"></lh-radio>
  <lh-radio label="丹青" value="danqing"></lh-radio>
  <lh-radio label="写意（禁用）" value="xieyi" disabled></lh-radio>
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

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| model-value | 目前選取值（受控） | `unknown` | `undefined` |
| disabled | 組級停用（疊加子項） | `boolean` | `false` |
| size | 組級尺寸（`small` / `medium` / `large`） | `string` | `'medium'` |
| name | 原生表單名（契約佔位） | `string` | `''` |

## Events

| 事件 | 說明 | 回呼參數 |
| --- | --- | --- |
| change | 選取值變化（重複點選同一項不觸發） | `{ value }` |

## 無障礙

- 組殼 `aria-role="radiogroup"`；選取標記由 `.lh-radio__box::after` 偽元素繪製

## relations 協議（端內實作登記）

與 lh-checkbox-group 同構：組宣告 descendant、子項宣告 ancestor，子項 attached 反查
拉初始態、組 linked 下發（冪等）；選取判定真源 share core（`isRadioChecked`，
Object.is 比較）。
