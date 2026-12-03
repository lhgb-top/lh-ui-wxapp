# Calendar 日曆面板

純 view 7 列網格（42 格按週分行，share `generateCalendarDays` 真源），
月份翻頁 `shiftCalendarMonth`。單選 / range（兩次點選確定起止）/
multiple 三種選擇模式；input 模式為觸發框 + 行內面板收起。

<div class="sim-frame">
  <div class="lh-calendar">
    <div class="lh-calendar__panels">
      <div class="lh-calendar__panel">
        <div class="lh-calendar__header">
          <div class="lh-calendar__title">2026年 11月</div>
        </div>
        <div class="lh-calendar__nav">
          <div class="lh-calendar__nav-row">
            <span class="lh-calendar__weekday">日</span>
            <span class="lh-calendar__weekday">一</span>
            <span class="lh-calendar__weekday">二</span>
            <span class="lh-calendar__weekday">三</span>
            <span class="lh-calendar__weekday">四</span>
            <span class="lh-calendar__weekday">五</span>
            <span class="lh-calendar__weekday">六</span>
          </div>
        </div>
        <div class="lh-calendar__grid">
          <div class="lh-calendar__row">
            <span class="lh-calendar__cell">1</span>
            <span class="lh-calendar__cell">2</span>
            <span class="lh-calendar__cell">3</span>
            <span class="lh-calendar__cell">4</span>
            <span class="lh-calendar__cell">5</span>
            <span class="lh-calendar__cell">6</span>
            <span class="lh-calendar__cell lh-calendar__cell--today">7</span>
          </div>
          <div class="lh-calendar__row">
            <span class="lh-calendar__cell">8</span>
            <span class="lh-calendar__cell lh-calendar__cell--selected">9</span>
            <span class="lh-calendar__cell">10</span>
            <span class="lh-calendar__cell">11</span>
            <span class="lh-calendar__cell">12</span>
            <span class="lh-calendar__cell">13</span>
            <span class="lh-calendar__cell">14</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

```xml
<lh-calendar model-value="{{value}}" bind:change="onChange"></lh-calendar>
```

```ts
Page({
  data: { value: null as unknown as Date },
  onChange(event: { detail?: { value?: Date } }) {
    this.setData({ value: event.detail?.value ?? null })
  },
})
```

```xml
<lh-calendar selection="range" model-value="{{range}}"></lh-calendar>
<lh-calendar mode="input" model-value="{{value}}"></lh-calendar>
```

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| model-value | 當前選取（單選 Date / range 與 multiple 為 Date[]。wxml 綁定會序列化 Date，元件內建容錯解析：`Date` / 數值時間戳 / `yyyy-MM-dd`[ `HH:mm`] 字串，見端內降級；properties 宣告為 `type: null` 任意型別） | Date \| number \| string \| Date[] | `null` |
| selection | 選擇模式 `single` / `range` / `multiple` | string | `single` |
| range | 可選日期範圍約束（區間外日期停用） | array | `null` |
| mode | 展示形態 `panel` 常駐 / `input` 點選展開 | string | `panel` |
| panels | 同時展示的月面板數 | number | `1` |
| placeholder | input 模式的佔位文字 | string | `''` |
| close-on-select | input 模式選取後是否自動收起面板 | boolean | `true` |

## Events

| 事件 | 說明 | 回呼參數 |
| --- | --- | --- |
| update:model-value | 選取變化 | `{ value }` |
| change | 選取變化 | `{ value }` |

## 端內降級

- `header` / `cell` 具名插槽不接入（MP 無作用域插槽）
- 鍵盤導航不接入（MP 無鍵盤事件）；文案固定中文
- `model-value` 容錯口徑：wxml 資料綁定會序列化 `Date`（時間戳 / `yyyy-MM-dd` 字串），
  元件內建容錯解析（`Date` / 數值時間戳 / `yyyy-MM-dd`[ `HH:mm`] 字串），無法識別的值
  回退到「今天」錨點（與 date-picker 的 P-08 預留口徑一致）；選取態與回顯文案同樣走該解析，
  其他序列化形態需呼叫方先自行轉為上述三種形態之一
