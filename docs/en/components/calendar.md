# Calendar

A pure-view 7-column grid (42 cells split into weeks, share `generateCalendarDays` as source of truth) with month paging via `shiftCalendarMonth`. Three selection modes: single / range (start and end set by two taps) / multiple; input mode is a trigger box plus a collapsible inline panel.

<div class="sim-frame">
  <div class="lh-calendar">
    <div class="lh-calendar__panels">
      <div class="lh-calendar__panel">
        <div class="lh-calendar__header">
          <div class="lh-calendar__title">November 2026</div>
        </div>
        <div class="lh-calendar__nav">
          <div class="lh-calendar__nav-row">
            <span class="lh-calendar__weekday">Sun</span>
            <span class="lh-calendar__weekday">Mon</span>
            <span class="lh-calendar__weekday">Tue</span>
            <span class="lh-calendar__weekday">Wed</span>
            <span class="lh-calendar__weekday">Thu</span>
            <span class="lh-calendar__weekday">Fri</span>
            <span class="lh-calendar__weekday">Sat</span>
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
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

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

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| model-value | Current selection (a single Date; for range and multiple, a Date[]. wxml binding serializes Date; the component has built-in tolerant parsing: `Date` / numeric timestamp / `yyyy-MM-dd`[ `HH:mm`] string — see on-device degradation; the property is declared as `type: null`, any type) | Date \| number \| string \| Date[] | `null` |
| selection | Selection mode `single` / `range` / `multiple` | string | `single` |
| range | Selectable date range constraint (dates outside the interval are disabled) | array | `null` |
| mode | Display form: `panel` always visible / `input` expand on tap | string | `panel` |
| panels | Number of month panels shown simultaneously | number | `1` |
| placeholder | Placeholder text for input mode | string | `''` |
| close-on-select | Whether the panel auto-collapses after selection in input mode | boolean | `true` |

## Events

| Event | Description | Callback |
| --- | --- | --- |
| update:model-value | Selection change | `{ value }` |
| change | Selection change | `{ value }` |

## On-device degradation

- The `header` / `cell` named slots are not supported (MP has no scoped slots)
- Keyboard navigation is not supported (MP has no key events); the text is fixed to Chinese
- `model-value` tolerant parsing: wxml data binding serializes `Date` (timestamp / `yyyy-MM-dd` string); the component has built-in tolerant parsing (`Date` / numeric timestamp / `yyyy-MM-dd`[ `HH:mm`] string), and values it cannot recognize fall back to the `today` anchor (consistent with date-picker's P-08 reserved behavior); the selection state and echo text also go through this parsing, and consumers must convert other serialized forms into one of the three accepted forms themselves
