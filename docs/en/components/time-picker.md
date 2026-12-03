# TimePicker

Time picking: three `scroll-view` columns for hours / minutes / seconds (the seconds column is
rendered only when `format` contains `ss`), anchored to the currently selected item via
`scroll-into-view`; hosted by `lh-root-portal` + two-frame measurement + an in-page transparent
mask. Column generation / formatting / validity checks run through share core pure functions.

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
          <div class="lh-time-picker-panel__column-title">Hour</div>
          <div class="lh-time-picker-panel__column-body">
            <div class="lh-time-picker-panel__column-item">09</div>
            <div class="lh-time-picker-panel__column-item lh-time-picker-panel__column-item--active">10</div>
            <div class="lh-time-picker-panel__column-item">11</div>
          </div>
        </div>
        <div class="lh-time-picker-panel__column">
          <div class="lh-time-picker-panel__column-title">Minute</div>
          <div class="lh-time-picker-panel__column-body">
            <div class="lh-time-picker-panel__column-item">29</div>
            <div class="lh-time-picker-panel__column-item lh-time-picker-panel__column-item--active">30</div>
            <div class="lh-time-picker-panel__column-item">31</div>
          </div>
        </div>
        <div class="lh-time-picker-panel__column">
          <div class="lh-time-picker-panel__column-title">Second</div>
          <div class="lh-time-picker-panel__column-body">
            <div class="lh-time-picker-panel__column-item lh-time-picker-panel__column-item--active">00</div>
            <div class="lh-time-picker-panel__column-item">01</div>
            <div class="lh-time-picker-panel__column-item">02</div>
          </div>
        </div>
      </div>
      <div class="lh-time-picker-panel__footer">
        <span class="lh-button lh-button--primary lh-button--medium" style="font-size: 12px;">Confirm</span>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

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

Two-step commit: tapping inside a column stages the value directly (the panel stays open), and
tapping "Confirm" commits it.

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| model-value | Bound value (Date; null when nothing is selected) | Date \| null | `null` |
| size | Size | string | `''` |
| disabled | Disabled | boolean | `false` |
| clearable | Clearable | boolean | `true` |
| placeholder | Placeholder (generated from format when omitted) | string | `''` |
| format | Time format (the seconds column is shown only when it contains ss) | string | `HH:mm:ss` |
| readonly | Readonly | boolean | `false` |
| start | Start hour (intersected with 0~23) | number | `0` |
| end | End hour | number | `24` |
| step-hour | Hour column step | number | `1` |
| step-minute | Minute column step | number | `1` |
| step-second | Second column step | number | `1` |

## On-device degradation

- `arrowControl` arrow stepping and keyboard navigation are not adopted (MP has no keyboard
  events; scrolling is left to the native scroll-view)
- `disabledHours` / `disabledMinutes` / `disabledSeconds` are function props that cannot be
  passed across properties, so they are not adopted (the `start` / `end` hour range still
  takes effect)
- The footer copy comes from share locales (`timepicker.now` / `timepicker.confirm`),
  switched via `<lh-config-provider locale="en-US">` or `setLhConfig({ locale })`,
  falling back to Chinese when no locale matches
