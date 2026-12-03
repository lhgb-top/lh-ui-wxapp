# TimePicker 時間選擇器

時間選擇：時 / 分 / 秒三列 `scroll-view`（`format` 含 `ss` 才渲染秒列），
`scroll-into-view` 錨點定位到當前選取項；`lh-root-portal` 承載 + 兩幀
度量 + 頁內透明遮罩。列生成 / 格式化 / 合法性驗證走 share core 純函式。

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 16px;">
    <div class="lh-time-picker">
      <div class="lh-time-picker__input">
        <span class="lh-time-picker__icon">🕐</span>
        <span class="lh-time-picker__value">10:30:00</span>
      </div>
    </div>
    <div class="lh-time-picker-panel" style="max-width: 260px;">
      <div class="lh-time-picker-panel__columns">
        <div class="lh-time-picker-panel__column">
          <div class="lh-time-picker-panel__column-title">時</div>
          <div class="lh-time-picker-panel__column-body">
            <div class="lh-time-picker-panel__column-item">09</div>
            <div class="lh-time-picker-panel__column-item lh-time-picker-panel__column-item--active">10</div>
            <div class="lh-time-picker-panel__column-item">11</div>
          </div>
        </div>
        <div class="lh-time-picker-panel__column">
          <div class="lh-time-picker-panel__column-title">分</div>
          <div class="lh-time-picker-panel__column-body">
            <div class="lh-time-picker-panel__column-item">29</div>
            <div class="lh-time-picker-panel__column-item lh-time-picker-panel__column-item--active">30</div>
            <div class="lh-time-picker-panel__column-item">31</div>
          </div>
        </div>
        <div class="lh-time-picker-panel__column">
          <div class="lh-time-picker-panel__column-title">秒</div>
          <div class="lh-time-picker-panel__column-body">
            <div class="lh-time-picker-panel__column-item lh-time-picker-panel__column-item--active">00</div>
            <div class="lh-time-picker-panel__column-item">01</div>
            <div class="lh-time-picker-panel__column-item">02</div>
          </div>
        </div>
      </div>
      <div class="lh-time-picker-panel__footer">
        <span class="lh-button lh-button--primary lh-button--medium" style="font-size: 12px;">確定</span>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

```xml
<lh-time-picker model-value="{{date}}" bind:change="onChange"></lh-time-picker>
```

```ts
Page({
  data: { date: null as unknown as Date },
  onChange(event: { detail?: { value?: Date } }) {
    this.setData({ date: event.detail?.value ?? null })
  },
})
```

兩步提交：列內點選直接落位（面板不關），點「確定」提交。

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| model-value | 綁定值（Date；null 未選擇） | Date \| null | `null` |
| size | 尺寸 | string | `''` |
| disabled | 停用 | boolean | `false` |
| clearable | 可清空 | boolean | `true` |
| placeholder | 佔位符（未傳時按 format 生成） | string | `''` |
| format | 時間格式（含 ss 才顯示秒列） | string | `HH:mm:ss` |
| readonly | 唯讀 | boolean | `false` |
| start | 開始小時（與 0~23 求交集） | number | `0` |
| end | 結束小時 | number | `24` |
| step-hour | 小時列步進 | number | `1` |
| step-minute | 分鐘列步進 | number | `1` |
| step-second | 秒列步進 | number | `1` |

## 端內降級

- `arrowControl` 箭頭步進與鍵盤導覽不接入（MP 無鍵盤事件；捲動交給
  scroll-view 原生捲動）
- `disabledHours` / `disabledMinutes` / `disabledSeconds` 為函式 props，
  無法跨 properties 傳遞，不接入（`start` / `end` 小時範圍仍生效）
- 底欄文案走 share locales（`timepicker.now` / `timepicker.confirm`），
  經 `<lh-config-provider locale="en-US">` 或 `setLhConfig({ locale })`
  切換，語言未命中回退中文兜底
