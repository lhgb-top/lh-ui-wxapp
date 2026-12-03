# Autocomplete 自動補全

輸入即過濾的建議輸入框：過濾走 share core 純函式（`filterSuggestions`
真源）；建議面板 `lh-root-portal` 承載 + 兩幀度量 + 頁內透明遮罩。

<div class="sim-frame">
  <div class="lh-autocomplete">
    <input class="lh-autocomplete__inner" value="水墨" placeholder="輸入關鍵字">
  </div>
  <div style="height: 8px;"></div>
  <div class="lh-autocomplete__dropdown" style="position: static; visibility: visible; max-width: 240px;">
    <div class="lh-autocomplete__option lh-autocomplete__option--selected">水墨風格</div>
    <div class="lh-autocomplete__option">水墨丹青</div>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

```xml
<lh-autocomplete
  model-value="{{value}}"
  options="{{options}}"
  placeholder="输入关键字"
  bind:change="onChange"
  bind:select="onSelect"
></lh-autocomplete>
```

```ts
Page({
  data: {
    value: '',
    options: [
      { label: '水墨风格', value: 'ink' },
      { label: '青绿山水', value: 'landscape' },
    ],
  },
  onChange(event: { detail?: { value?: string } }) {
    this.setData({ value: event.detail?.value ?? '' })
  },
  onSelect(event: { detail?: { value?: string | number } }) {
    console.log('选中提交值：', event.detail?.value)
  },
})
```

share 契約：`label` 是展示與輸入回填文案，`value` 是提交值——選取後
輸入框回填 label，`model-value` / `change` 提交 value，`select` 同時
攜帶兩者。

## 過濾口徑

`case-sensitive` 關閉時大小寫不敏感；`trim` 開啟時過濾前去除查詢串首尾
空白（share `filterSuggestions` 真源）。空查詢串傳回全部選項。

## 聚焦展開

`open-on-focus` 開啟（預設）時聚焦即展開建議面板；關閉後僅在輸入時展開。

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| model-value | 當前值（輸入態即查詢串；選取後為選項 value） | string | `''` |
| options | 選項（label 展示與回填，value 提交；可 disabled） | array | `[]` |
| case-sensitive | 過濾大小寫敏感 | boolean | `false` |
| trim | 過濾前 trim 查詢串 | boolean | `true` |
| placeholder | 佔位符 | string | `''` |
| disabled | 停用 | boolean | `false` |
| open-on-focus | 聚焦即展開建議面板 | boolean | `true` |
| placement | 彈出方位 | string | `bottom` |

## Events

| 事件 | 說明 | 回呼參數 |
| --- | --- | --- |
| update:model-value | 值變化（輸入即觸發；選取提交 value） | `{ value }` |
| change | 值變化 | `{ value }` |
| select | 選取建議項 | `{ value, option }` |
| visible-change | 面板顯隱 | `{ visible }` |

## 端內降級

- 鍵盤導航（上下高亮 / Esc / Enter 選取）不接入：MP input 無按鍵事件，
  點選選項即選取
- highlight 跟隨手勢不接入；aria 屬性不接入（MP 無障礙屬性通道）
- `fetch-suggestions` 函式類 prop 不接入：過濾統一走 options 靜態列表 +
  share `filterSuggestions`
- 頁內透明遮罩 `__mask` 與建議列表捲動容器 `__options` 為構建期補丁
  （uniapp 寫在 SFC 行內樣式，見 AGENTS.md 紅線 2 登記）
