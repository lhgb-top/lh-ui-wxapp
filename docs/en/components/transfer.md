# Transfer

A two-panel layout (left source / right target), each with a select-all header + search + a
`scroll-view` list, and bidirectional move buttons in the middle. Partitioning / checking /
select-all / moving / filtering all run through share core pure functions; the checkboxes embed
this repo's `lh-checkbox`.

<div class="sim-frame">
  <div class="lh-transfer" style="display: flex; gap: 12px; align-items: center;">
    <div class="lh-transfer-panel" style="flex: 1;">
      <div class="lh-transfer-panel__header">
        <span class="lh-transfer-panel__checkbox"></span>
        <span class="lh-transfer-panel__count">0 / 3</span>
        <span>Source list</span>
      </div>
      <div class="lh-transfer-panel__body">
        <label style="display: flex; align-items: center; gap: 8px;">
          <span class="lh-checkbox"><span class="lh-checkbox__box"></span></span>
          <span class="lh-transfer-panel__item-label">Option one</span>
        </label>
        <label class="lh-transfer-panel__item lh-transfer-panel__item--disabled" style="display: flex; align-items: center; gap: 8px; opacity: 0.5;">
          <span class="lh-checkbox lh-checkbox--disabled"><span class="lh-checkbox__box"></span></span>
          <span class="lh-transfer-panel__item-label">Option two (disabled)</span>
        </label>
        <label style="display: flex; align-items: center; gap: 8px;">
          <span class="lh-checkbox"><span class="lh-checkbox__box"></span></span>
          <span class="lh-transfer-panel__item-label">Option three</span>
        </label>
      </div>
    </div>
    <div class="lh-transfer__actions">
      <span class="lh-transfer__button">→</span>
      <span class="lh-transfer__button">←</span>
    </div>
    <div class="lh-transfer-panel" style="flex: 1;">
      <div class="lh-transfer-panel__header">
        <span class="lh-transfer-panel__checkbox"></span>
        <span class="lh-transfer-panel__count">1 / 3</span>
        <span>Target list</span>
      </div>
      <div class="lh-transfer-panel__body">
        <label style="display: flex; align-items: center; gap: 8px;">
          <span class="lh-checkbox lh-checkbox--checked"><span class="lh-checkbox__box"></span></span>
          <span class="lh-transfer-panel__item-label">Option four</span>
        </label>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

```xml
<lh-transfer data="{{data}}" model-value="{{value}}" bind:change="onChange"></lh-transfer>
```

```ts
Page({
  data: {
    value: [] as Array<string | number>,
    data: [{ key: '1', label: 'Option 1' }, { key: '2', label: 'Option 2' }],
  },
  onChange(event: { detail?: { value?: Array<string | number> } }) {
    this.setData({ value: event.detail?.value ?? [] })
  },
})
```

`model-value` is the key list on the left (source) side; after a move it is passed back via
`update:model-value` / `change`.

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| data | Full data (`{key, label, disabled?}`) | array | `[]` |
| model-value | Left (source) key list (controlled) | array | `[]` |
| disabled | Disabled | boolean | `false` |

## Events

| Event | Description | Callback |
| --- | --- | --- |
| update:model-value | Source key list change | `{ value }` |
| change | Move completed | `{ value, direction }` |

## On-device degradation

- Keyboard navigation is not adopted
- Panel titles come from share locales (`transfer.sourceTitle` / `transfer.targetTitle`),
  switched via `<lh-config-provider locale="en-US">` or `setLhConfig({ locale })`,
  falling back to Chinese when no locale matches; the placeholder / empty-state copy is fixed
  Chinese
- The select-all box's indeterminate state is carried by the `indeterminate` attribute of
  `lh-checkbox` (the some state renders the `--indeterminate` half-selected style)
