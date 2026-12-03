# Rate

Star rating: whole-star tapping; text and echo go through the share core pure functions.

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 12px;">
    <div class="lh-rate">
      <span class="lh-rate__star lh-rate__star--static lh-rate__star--full">★</span>
      <span class="lh-rate__star lh-rate__star--static lh-rate__star--full">★</span>
      <span class="lh-rate__star lh-rate__star--static lh-rate__star--full">★</span>
      <span class="lh-rate__star lh-rate__star--static">★</span>
      <span class="lh-rate__star lh-rate__star--static">★</span>
      <span class="lh-rate__score">3 points</span>
    </div>
    <div class="lh-rate" style="opacity: 0.5;">
      <span class="lh-rate__star lh-rate__star--static lh-rate__star--full">★</span>
      <span class="lh-rate__star lh-rate__star--static lh-rate__star--full">★</span>
      <span class="lh-rate__star lh-rate__star--static">★</span>
      <span class="lh-rate__star lh-rate__star--static">★</span>
      <span class="lh-rate__star lh-rate__star--static">★</span>
    </div>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

```xml
<lh-rate model-value="{{score}}" max="{{5}}" bind:change="onChange"></lh-rate>
```

```ts
Page({
  data: { score: 3 },
  onChange(event: { detail?: { value?: number } }) {
    this.setData({ score: event.detail?.value ?? 0 })
  },
})
```

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| model-value | Bound value (number of stars) | number | `0` |
| max | Maximum number of stars | number | `5` |
| allow-half | Half stars (degraded to whole-star tapping on this end, see below) | boolean | `false` |
| readonly | Read-only | boolean | `false` |
| disabled | Disabled | boolean | `false` |
| character | Custom character | string | `★` |
| show-score | Show the score text | boolean | `false` |
| score-template | Score template (`{score}` placeholder) | string | `{score}` |

## On-device degradation

- `allow-half` half stars are degraded to whole stars on this end: MP touch events
  provide no reliable half-pixel hit detection, so a tap always lands on a whole
  star (the same degradation as the uniapp MP branch)
