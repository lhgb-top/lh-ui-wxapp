# Slider

Slider: touch dragging + tapping the track snaps to the nearest endpoint; percentages and filling
go through the share core pure functions.

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 22px;">
    <div class="lh-slider">
      <div class="lh-slider__track">
        <div class="lh-slider__bar" style="width: 40%;"></div>
        <div class="lh-slider__button-wrapper" style="left: 40%;"><div class="lh-slider__button"></div></div>
      </div>
    </div>
    <div class="lh-slider">
      <div class="lh-slider__track">
        <div class="lh-slider__bar" style="width: 75%;"></div>
        <div class="lh-slider__button-wrapper" style="left: 75%;"><div class="lh-slider__button"></div></div>
      </div>
      <div class="lh-slider__marks">
        <span class="lh-slider__mark">0</span>
        <span class="lh-slider__mark">50</span>
        <span class="lh-slider__mark">100</span>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

```xml
<lh-slider model-value="{{value}}" min="{{0}}" max="{{100}}" bind:change="onChange"></lh-slider>
```

```ts
Page({
  data: { value: 30 },
  onChange(event: { detail?: { value?: number } }) {
    this.setData({ value: event.detail?.value ?? 0 })
  },
})
```

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| model-value | Bound value | number | `null` |
| min | Minimum value | number | `0` |
| max | Maximum value | number | `100` |
| step | Step size | number | `1` |
| disabled | Disabled | boolean | `false` |
| range | Range mode (not supported on this end) | boolean | `false` |
| show-input | Show an input box (not supported on this end) | boolean | `false` |
| size | Size | string | `''` |
| marks | Scale marks | object | `null` |

## On-device degradation

- `model-value` is not written back during dragging; the value is committed on release
  (a local mirror carries the drag)
- Track measurement is preheated before the first interaction (an asynchronous SelectorQuery cache)
- `range` / `show-input` / `marks` are not supported on this end (MP has no reliable dual-thumb
  and input-box linkage)
