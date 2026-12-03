# InputNumber

Numeric input: `+/-` controls + a keyboard input draft. Range constraints and stepping go through share
core pure functions.

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 16px;">
    <div class="lh-input-number">
      <span class="lh-input-number__decrease">−</span>
      <input class="lh-input-number__input" value="3">
      <span class="lh-input-number__increase">+</span>
    </div>
    <div class="lh-input-number" style="opacity: 0.5;">
      <span class="lh-input-number__decrease">−</span>
      <input class="lh-input-number__input" value="10" disabled>
      <span class="lh-input-number__increase">+</span>
    </div>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

```xml
<lh-input-number model-value="{{count}}" min="{{1}}" max="{{10}}" step="{{1}}" bind:change="onChange"></lh-input-number>
```

```ts
Page({
  data: { count: 1 },
  onChange(event: { detail?: { value?: number } }) {
    this.setData({ count: event.detail?.value ?? 0 })
  },
})
```

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| model-value | Bound value | number \| null | `null` |
| min | Minimum value | number | `-Infinity` |
| max | Maximum value | number | `Infinity` |
| step | Step size | number | `1` |
| step-strictly | Only multiples of the step can be entered | boolean | `false` |
| precision | Numeric precision | number | — |
| disabled | Disabled | boolean | `false` |
| size | Size | string | `''` |
| controls | Show the +/- controls | boolean | `true` |
| placeholder | Placeholder | string | `''` |

## On-device degradation

- The input draft is committed on blur / Enter, the same two-step commit as uniapp
