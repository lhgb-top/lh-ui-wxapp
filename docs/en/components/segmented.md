# Segmented

Single-choice segmented control: option normalization and selection logic use the share core pure functions.

<div class="sim-frame">
  <div class="lh-segmented">
    <span class="lh-segmented__option lh-segmented__option--checked">Day</span>
    <span class="lh-segmented__option">Week</span>
    <span class="lh-segmented__option">Month</span>
    <span class="lh-segmented__option">Year</span>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

```xml
<lh-segmented
  model-value="{{seg}}"
  options="{{[{label:'A',value:'a'},{label:'B',value:'b'}]}}"
  bind:change="onChange"
></lh-segmented>
```

```ts
Page({
  data: { seg: 'b' },
  onChange(event: { detail?: { value?: string } }) {
    this.setData({ seg: event.detail?.value ?? '' })
  },
})
```

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| model-value | Bound value | string \| number | — |
| options | Options (`{label, value, disabled?}`) | array | `[]` |
| disabled | Disabled | boolean | `false` |
| size | Size | string | `''` |
