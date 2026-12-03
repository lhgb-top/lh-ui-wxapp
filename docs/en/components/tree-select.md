# TreeSelect

A select trigger + an embedded `lh-tree` panel (carried by `lh-root-portal` + two-frame
measurement + an in-page transparent mask). Share core has no tree-select module; this component
is a registered glue composition: all pure tree logic lives in lh-tree consuming core/tree pure
functions, and this component has zero copies (isomorphic to the uniapp platform and aligned
with the plus form).

<div class="sim-frame">
  <div class="lh-tree-select">
    <div class="lh-tree-select__trigger">
      <span class="lh-tree-select__value">Directory one / Subdirectory 1-2</span>
      <span class="lh-tree-select__arrow">▾</span>
    </div>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

```xml
<lh-tree-select data="{{data}}" model-value="{{value}}" bind:change="onChange"></lh-tree-select>
```

```ts
Page({
  data: {
    value: '',
    data: [
      { key: '1', label: 'Level 1 node 1', children: [{ key: '1-1', label: 'Level 2 node 1-1' }] },
    ],
  },
  onChange(event: { detail?: { value?: string } }) {
    this.setData({ value: event.detail?.value ?? '' })
  },
})
```

In single-select mode, tapping a node selects it and closes the panel; in multi-select mode
(`multiple`) checkboxes are shown and the value is an array of checked keys (parent-child
cascading). The trigger echoes the selected keys' labels joined by "、".

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| data | Tree data | array | `[]` |
| model-value | Current value (string for single select / string[] for multi select) | string \| string[] | `null` |
| multiple | Multi-select | boolean | `false` |
| disabled | Disabled | boolean | `false` |
| placeholder | Placeholder text | string | `''` |

## On-device degradation

- The panel is controlled by `wx:if`: each time it opens, the embedded tree is remounted, with
  the current value as the `default-*-keys` initial value (the tree is in an uncontrolled state
  on this platform); the placeholder text is fixed Chinese by default
