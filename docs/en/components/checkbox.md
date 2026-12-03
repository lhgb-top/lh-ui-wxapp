# Checkbox

Self-drawn view form (component visuals consistent across platforms); the check mark uses an iconfont.

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 12px;">
    <label style="display: flex; align-items: center; gap: 8px;">
      <span class="lh-checkbox lh-checkbox--checked"><span class="lh-checkbox__box"></span></span>
      <span class="lh-checkbox__label" style="font-size: 14px;">Checked</span>
    </label>
    <label style="display: flex; align-items: center; gap: 8px;">
      <span class="lh-checkbox"><span class="lh-checkbox__box"></span></span>
      <span class="lh-checkbox__label" style="font-size: 14px;">Unchecked</span>
    </label>
    <label style="display: flex; align-items: center; gap: 8px; opacity: 0.5;">
      <span class="lh-checkbox lh-checkbox--disabled"><span class="lh-checkbox__box"></span></span>
      <span class="lh-checkbox__label" style="font-size: 14px;">Disabled</span>
    </label>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage (single-item controlled)

```xml
<lh-checkbox label="Agree to the user agreement" checked="{{checked}}" bind:change="onChange"></lh-checkbox>
```

```ts
Page({
  data: { checked: false },
  onChange(event: { detail?: { checked?: boolean } }) {
    this.setData({ checked: event.detail?.checked ?? false })
  },
})
```

## List multi-select (maintain the set yourself)

```xml
<lh-checkbox
  wx:for="{{options}}"
  wx:key="value"
  label="{{item.label}}"
  value="{{item.value}}"
  checked="{{selected.includes(item.value)}}"
  data-value="{{item.value}}"
  bind:change="onItemChange"
></lh-checkbox>
```

```ts
Page({
  data: {
    options: [{ label: 'A', value: 'a' }, { label: 'B', value: 'b' }],
    selected: ['a'] as string[],
  },
  onItemChange(event) {
    const { checked } = event.detail
    const value = event.currentTarget.dataset.value
    const next = checked
      ? [...this.data.selected, value]
      : this.data.selected.filter((v) => v !== value)
    this.setData({ selected: next })
  },
})
```

> P1 will provide a `lh-checkbox-group` component to host the set semantics (aligned with the form components of the other platforms).

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| value | The value of this item (collected in set mode) | any | — |
| label | Label copy | string | — |
| disabled | Disabled | boolean | `false` |
| checked | Controlled checked state | boolean | `false` |
| indeterminate | Indeterminate state (`--indeterminate` modifier, select-all scenarios; takes rendering precedence over checked) | boolean | `false` |

## Slots

| Slot | Description |
| --- | --- |
| default | Label copy fallback (the label prop wins; when both are present, the slot content is appended after label) |

## Events

| Event | Description | Callback |
| --- | --- | --- |
| bind:change | Toggle | `{ checked, value }` |
