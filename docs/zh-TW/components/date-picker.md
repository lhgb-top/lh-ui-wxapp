# DatePicker 日期選擇器

日期選擇：面板為 view 自繪三視圖（日期 7 列網格 ⇄ 月份 12 格 ⇄ 年份
12 格，點標題逐級下鑽），`lh-root-portal` 承載 + 兩幀度量 + 頁內透明
遮罩。日曆生成 / 格式化走 share core 純函式。

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 16px;">
    <div class="lh-date-picker">
      <div class="lh-date-picker__input">
        <span class="lh-date-picker__icon">📅</span>
        <span class="lh-date-picker__value">2026-11-07</span>
        <span class="lh-date-picker__separator">至</span>
        <span class="lh-date-picker__input-inner lh-date-picker__input-inner--placeholder">結束日期</span>
      </div>
    </div>
    <div class="lh-date-picker-panel" style="max-width: 280px;">
      <div class="lh-date-picker-panel__header">
        <span class="lh-date-picker-panel__title"><span class="lh-date-picker-panel__title-text">2026年 11月</span></span>
      </div>
      <div style="display: grid; grid-template-columns: repeat(7, 1fr); text-align: center;">
        <span class="lh-date-picker-panel__weekday">日</span>
        <span class="lh-date-picker-panel__weekday">一</span>
        <span class="lh-date-picker-panel__weekday">二</span>
        <span class="lh-date-picker-panel__weekday">三</span>
        <span class="lh-date-picker-panel__weekday">四</span>
        <span class="lh-date-picker-panel__weekday">五</span>
        <span class="lh-date-picker-panel__weekday">六</span>
        <span class="lh-date-picker-panel__day">1</span>
        <span class="lh-date-picker-panel__day">2</span>
        <span class="lh-date-picker-panel__day">3</span>
        <span class="lh-date-picker-panel__day">4</span>
        <span class="lh-date-picker-panel__day">5</span>
        <span class="lh-date-picker-panel__day">6</span>
        <span class="lh-date-picker-panel__day">7</span>
      </div>
      <div class="lh-date-picker-panel__footer">
        <span class="lh-date-picker-panel__btn">今天</span>
        <span class="lh-date-picker-panel__btn">確定</span>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

```xml
<lh-date-picker model-value="{{date}}" bind:change="onChange"></lh-date-picker>
```

```ts
Page({
  data: { date: null as unknown as Date },
  onChange(event: { detail?: { value?: Date } }) {
    this.setData({ date: event.detail?.value ?? null })
  },
})
```

兩步提交：面板內點選進入暫存，點「確定」才提交（與 plus / uniapp 一致）；
月份 / 年份模式點選即選取並關閉。

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| model-value | 綁定值（Date / 區間二元組 / null） | Date \| Date[] \| null | `null` |
| mode | 模式 `date` / `month` / `year` / `datetime` / `range` | string | `date` |
| size | 尺寸 | string | `''` |
| disabled | 停用 | boolean | `false` |
| clearable | 可清空 | boolean | `true` |
| placeholder | 佔位符（未傳時按 format 生成） | string | `''` |
| format | 顯示格式（`yyyy` / `MM` / `dd` 定寬 token） | string | `yyyy-MM-dd` |
| readonly | 唯讀 | boolean | `false` |
| range-separator | 區間分隔符 | string | `至` |

## 端內降級

- `datetime` / `range` 與家族台帳 P-08 一致僅型別預留（外部傳入區間值時
  確認不會覆蓋）；`cellClassName` / `disabledDate` / `minDate` / `maxDate`
  為函式 / Date 類 props，無法跨 properties 傳遞，不接入
- 鍵盤導航不接入（MP 無鍵盤事件）；底欄文案走 share locales
  (`datepicker.today` / `datepicker.confirm`)，經
  `<lh-config-provider locale="en-US">` 或 `setLhConfig({ locale })`
  切換，語言未命中回退中文兜底
