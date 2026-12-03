# CheckboxGroup 核取方塊組

核取方塊分組容器：組內維護已選值集合（受控 `model-value`），子項點選經微信原生
relations 上報組 toggle，組再統一下發選取態 / 組級停用 / 組級尺寸——page 層不再需要
手工維護 values 陣列。不寫分組標籤時，`lh-checkbox` 的「單項受控」用法完全不變。

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 10px;">
    <label style="display: flex; align-items: center; gap: 8px;">
      <span class="lh-checkbox lh-checkbox--checked"><span class="lh-checkbox__box"></span></span>
      <span class="lh-checkbox__label" style="font-size: 14px;">水墨（組內選取）</span>
    </label>
    <label style="display: flex; align-items: center; gap: 8px;">
      <span class="lh-checkbox"><span class="lh-checkbox__box"></span></span>
      <span class="lh-checkbox__label" style="font-size: 14px;">丹青</span>
    </label>
    <label style="display: flex; align-items: center; gap: 8px; opacity: 0.5;">
      <span class="lh-checkbox lh-checkbox--disabled"><span class="lh-checkbox__box"></span></span>
      <span class="lh-checkbox__label" style="font-size: 14px;">組級停用項</span>
    </label>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

```xml
<view class="demo-note">当前值：{{values}}</view>
<lh-checkbox-group model-value="{{values}}" bind:change="onChange">
  <lh-checkbox label="水墨" value="ink"></lh-checkbox>
  <lh-checkbox label="丹青" value="danqing"></lh-checkbox>
  <lh-checkbox label="写意（禁用）" value="xieyi" disabled></lh-checkbox>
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

外部整體賦值（全選 / 反選 / 表單回填）直接改 `values`，組會同步下發子項：

```ts
this.setData({ values: ['ink', 'danqing', 'gongbi', 'xieyi'] })
```

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| model-value | 已選值集合（受控） | `unknown[]` | `[]` |
| disabled | 組級停用（疊加子項，子項自身 disabled 仍獨立生效） | `boolean` | `false` |
| size | 組級尺寸（`small` / `medium` / `large`） | `string` | `'medium'` |
| name | 原生表單名（契約佔位） | `string` | `''` |

## Events

| 事件 | 說明 | 回呼參數 |
| --- | --- | --- |
| change | 子項點選導致集合變化 | `{ values }` |

## 無障礙

- 組殼 `aria-role="group"`；子項勾選標記由 `.lh-checkbox__box::after` 偽元素繪製

## relations 協議（端內實作登記）

- 組宣告 `../lh-checkbox/lh-checkbox` 的 descendant 關聯；子項宣告 ancestor
- 子項 attached 時反查組拉初始態；組 linked 時對子項下發（雙重兜底，冪等）
- 選取集合計算真源在 share core（`toggleCheckboxValue` 不可變更新）
