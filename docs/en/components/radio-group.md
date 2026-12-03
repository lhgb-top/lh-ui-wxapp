# RadioGroup

Single-choice grouping container: the group maintains the currently selected value
(controlled `model-value`); child taps report the toggle to the group via WeChat
native relations, and the group then uniformly dispatches the checked state /
group-level disabled / group-level size. When no group label is written, the
`lh-radio` "page-layer pass-through model-value" usage stays exactly the same.

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 10px;">
    <label style="display: flex; align-items: center; gap: 8px;">
      <span class="lh-radio lh-radio--primary lh-radio--checked"><span class="lh-radio__box"></span></span>
      <span class="lh-radio__label" style="font-size: 14px;">水墨 (currently selected)</span>
    </label>
    <label style="display: flex; align-items: center; gap: 8px;">
      <span class="lh-radio lh-radio--primary"><span class="lh-radio__box"></span></span>
      <span class="lh-radio__label" style="font-size: 14px;">丹青</span>
    </label>
    <label style="display: flex; align-items: center; gap: 8px; opacity: 0.5;">
      <span class="lh-radio lh-radio--primary lh-radio--disabled"><span class="lh-radio__box"></span></span>
      <span class="lh-radio__label" style="font-size: 14px;">Group-level disabled item</span>
    </label>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

```xml
<view class="demo-note">Current value: {{picked}}</view>
<lh-radio-group model-value="{{picked}}" bind:change="onChange">
  <lh-radio label="水墨" value="ink"></lh-radio>
  <lh-radio label="丹青" value="danqing"></lh-radio>
  <lh-radio label="Freehand (disabled)" value="xieyi" disabled></lh-radio>
</lh-radio-group>
```

```ts
Page({
  data: { picked: 'ink' },
  onChange(event: { detail?: { value?: unknown } }) {
    this.setData({ picked: event.detail?.value })
  },
})
```

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| model-value | Currently selected value (controlled) | `unknown` | `undefined` |
| disabled | Group-level disabled (stacks with the child's own) | `boolean` | `false` |
| size | Group-level size (`small` / `medium` / `large`) | `string` | `'medium'` |
| name | Native form name (contract placeholder) | `string` | `''` |

## Events

| Event | Description | Callback |
| --- | --- | --- |
| change | Selected value change (re-tapping the same item does not trigger it) | `{ value }` |

## Accessibility

- The group shell carries `aria-role="radiogroup"`; the check mark is drawn by the
  `.lh-radio__box::after` pseudo-element

## relations protocol (on-device implementation notes)

Isomorphic with lh-checkbox-group: the group declares the descendant relation and
the children declare the ancestor relation; on child attach, a reverse lookup pulls
the initial state, and on group link the group dispatches (idempotent); the source
of truth for the checked computation is share core (`isRadioChecked`, an Object.is
comparison).
