# Select

Dropdown selection: trigger (text / clear / arrow) + overlay (carried by `lh-root-portal`,
positioned via two-frame measurement) + an in-page transparent mask (tap outside to close).
Options are hosted in a `scroll-view` inside the panel; when `filterable` is set the panel also
contains a filter input.

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 16px;">
    <div class="lh-select">
      <div class="lh-select__trigger">
        <span class="lh-select__value">Option one</span>
        <span class="lh-select__arrow">▾</span>
      </div>
    </div>
    <div class="lh-select">
      <div class="lh-select__trigger">
        <span class="lh-select__value lh-select__value--placeholder">Please select</span>
        <span class="lh-select__arrow">▾</span>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

```xml
<lh-select model-value="{{value}}" options="{{options}}" bind:change="onChange"></lh-select>
```

```ts
Page({
  data: {
    value: '',
    options: [
      { label: 'Option one', value: '1' },
      { label: 'Option two', value: '2' },
    ],
  },
  onChange(event: { detail?: { value?: string } }) {
    this.setData({ value: event.detail?.value ?? '' })
  },
})
```

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| model-value | Bound value | any | — |
| options | Options (`{label, value, disabled?}`) | array | `[]` |
| size | Size | string | `''` |
| disabled | Disabled | boolean | `false` |
| clearable | Clearable | boolean | `false` |
| placeholder | Placeholder | string | `''` |
| filterable | Filterable | boolean | `false` |
| placement | Popup placement | string | `bottom` |

## On-device degradation

- Transition animations are not wired up (enter/leave states are driven directly by the visible toggle)
- Keyboard navigation is not supported (MP has no key events)
