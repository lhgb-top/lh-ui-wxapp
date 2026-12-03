# DatePicker

Date picking: the panel is a self-drawn three-view layout built from views (a 7-column date grid ⇄ a 12-cell month view ⇄ a 12-cell year view; tapping the title drills down level by level), hosted by `lh-root-portal` + two-frame measurement + an in-page transparent mask. Calendar generation / formatting runs through share core pure functions.

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 16px;">
    <div class="lh-date-picker">
      <div class="lh-date-picker__input">
        <span class="lh-date-picker__icon">📅</span>
        <span class="lh-date-picker__value">2026-11-07</span>
        <span class="lh-date-picker__separator">to</span>
        <span class="lh-date-picker__input-inner lh-date-picker__input-inner--placeholder">End date</span>
      </div>
    </div>
    <div class="lh-date-picker-panel" style="max-width: 280px;">
      <div class="lh-date-picker-panel__header">
        <span class="lh-date-picker-panel__title"><span class="lh-date-picker-panel__title-text">November 2026</span></span>
      </div>
      <div style="display: grid; grid-template-columns: repeat(7, 1fr); text-align: center;">
        <span class="lh-date-picker-panel__weekday">Sun</span>
        <span class="lh-date-picker-panel__weekday">Mon</span>
        <span class="lh-date-picker-panel__weekday">Tue</span>
        <span class="lh-date-picker-panel__weekday">Wed</span>
        <span class="lh-date-picker-panel__weekday">Thu</span>
        <span class="lh-date-picker-panel__weekday">Fri</span>
        <span class="lh-date-picker-panel__weekday">Sat</span>
        <span class="lh-date-picker-panel__day">1</span>
        <span class="lh-date-picker-panel__day">2</span>
        <span class="lh-date-picker-panel__day">3</span>
        <span class="lh-date-picker-panel__day">4</span>
        <span class="lh-date-picker-panel__day">5</span>
        <span class="lh-date-picker-panel__day">6</span>
        <span class="lh-date-picker-panel__day">7</span>
      </div>
      <div class="lh-date-picker-panel__footer">
        <span class="lh-date-picker-panel__btn">Today</span>
        <span class="lh-date-picker-panel__btn">Confirm</span>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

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

Two-step commit: tapping inside the panel stages the selection, and only tapping "Confirm" commits it (consistent with plus / uniapp); in month / year mode a tap selects and closes immediately.

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| model-value | Bound value (Date / range pair / null) | Date \| Date[] \| null | `null` |
| mode | Mode `date` / `month` / `year` / `datetime` / `range` | string | `date` |
| size | Size | string | `''` |
| disabled | Disabled | boolean | `false` |
| clearable | Clearable | boolean | `true` |
| placeholder | Placeholder (generated from format when omitted) | string | `''` |
| format | Display format (`yyyy` / `MM` / `dd` fixed-width tokens) | string | `yyyy-MM-dd` |
| readonly | Readonly | boolean | `false` |
| range-separator | Range separator | string | `至` |

## On-device degradation

- `datetime` / `range` are type-only reservations consistent with the family log P-08 (passing in a range value externally is confirmed not to overwrite); `cellClassName` / `disabledDate` / `minDate` / `maxDate` are function / Date-typed props that cannot be passed across properties, so they are not adopted
- Keyboard navigation is not adopted (MP has no keyboard events); the footer copy comes from share locales (`datepicker.today` / `datepicker.confirm`), switched via `<lh-config-provider locale="en-US">` or `setLhConfig({ locale })`, falling back to Chinese when no locale matches
