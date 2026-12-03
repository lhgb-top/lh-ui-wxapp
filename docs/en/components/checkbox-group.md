# CheckboxGroup

Checkbox grouping container: the group maintains the selected value set (controlled `model-value`); child taps report the toggle to the group via WeChat native relations, and the group then dispatches the checked state / group-level disabled / group-level size uniformly — the page layer no longer needs to maintain the values array by hand. When no group label is written, the `lh-checkbox` "single-item controlled" usage stays exactly the same.

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 10px;">
    <label style="display: flex; align-items: center; gap: 8px;">
      <span class="lh-checkbox lh-checkbox--checked"><span class="lh-checkbox__box"></span></span>
      <span class="lh-checkbox__label" style="font-size: 14px;">水墨（组内选中）</span>
    </label>
    <label style="display: flex; align-items: center; gap: 8px;">
      <span class="lh-checkbox"><span class="lh-checkbox__box"></span></span>
      <span class="lh-checkbox__label" style="font-size: 14px;">Color painting</span>
    </label>
    <label style="display: flex; align-items: center; gap: 8px; opacity: 0.5;">
      <span class="lh-checkbox lh-checkbox--disabled"><span class="lh-checkbox__box"></span></span>
      <span class="lh-checkbox__label" style="font-size: 14px;">Group-level disabled item</span>
    </label>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

```xml
<view class="demo-note">Current value: {{values}}</view>
<lh-checkbox-group model-value="{{values}}" bind:change="onChange">
  <lh-checkbox label="水墨" value="ink"></lh-checkbox>
  <lh-checkbox label="Color painting" value="danqing"></lh-checkbox>
  <lh-checkbox label="Freehand (disabled)" value="xieyi" disabled></lh-checkbox>
</lh-checkbox-group>
```

```ts
Page({
  data: { values: ['ink'] },
  onChange(event: { detail?: { values?: unknown[] } }) {
    this.setData({ values: event.detail?.values ?? [] })
  },
})
```

External bulk assignment (select all / invert selection / form backfill) just modifies `values`, and the group syncs the change down to the children:

```ts
this.setData({ values: ['ink', 'danqing', 'gongbi', 'xieyi'] })
```

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| model-value | Selected value set (controlled) | `unknown[]` | `[]` |
| disabled | Group-level disabled (stacks with the child's own disabled, which still applies independently) | `boolean` | `false` |
| size | Group-level size (`small` / `medium` / `large`) | `string` | `'medium'` |
| name | Native form name (contract placeholder) | `string` | `''` |

## Events

| Event | Description | Callback |
| --- | --- | --- |
| change | A child tap caused the set to change | `{ values }` |

## Accessibility

- The group shell carries `aria-role="group"`; the child check mark is drawn by the `.lh-checkbox__box::after` pseudo-element

## relations protocol (on-device implementation notes)

- The group declares a descendant relation to `../lh-checkbox/lh-checkbox`; children declare the ancestor relation
- On child attach, the child looks up the group to pull the initial state; on group link, the group dispatches to the children (double fallback, idempotent)
- The source of truth for the selected-set computation lives in share core (`toggleCheckboxValue`, immutable update)
