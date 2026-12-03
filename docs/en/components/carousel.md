# Carousel

Horizontal carousel: a wrapper around the native `swiper` (no hand-rolled gestures), mapping autoplay / interval / circular, with change callbacks unified in one place, and custom-drawn dots (bottom in document flow / overlay). Page-index math consumes `@lh-ui/share/lib/core/carousel/logic`.

<div class="sim-frame">
  <div style="position: relative; height: 120px; border-radius: 8px; overflow: hidden; background: #2b4c7c; color: #fff; display: flex; align-items: center; justify-content: center;">
    Landscape page one
    <div style="position: absolute; bottom: 8px; left: 0; right: 0; display: flex; gap: 8px; justify-content: center;">
      <span style="width: 8px; height: 8px; border-radius: 50%; background: #fff;"></span>
      <span style="width: 8px; height: 8px; border-radius: 50%; background: rgba(255,255,255,0.4);"></span>
      <span style="width: 8px; height: 8px; border-radius: 50%; background: rgba(255,255,255,0.4);"></span>
    </div>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

> **Platform difference (registered)**: native WeChat WXML has no scoped slots, so page content is written directly as native `swiper-item`s inside the default slot by the consumer (pass-through form), and the page count is passed in via `count` for the custom-drawn dots — different from the web trio's "default slot with multiple children auto-counts pages" and uniapp's "items data-driven" approaches; `show-arrow` is a web desktop form and is not rendered on this platform.

## Basic usage

```xml
<lh-carousel count="{{3}}" height="{{140}}">
  <swiper-item><view class="page">Page one</view></swiper-item>
  <swiper-item><view class="page">Page two</view></swiper-item>
  <swiper-item><view class="page">Page three</view></swiper-item>
</lh-carousel>
```

## Autoplay and non-looping

```xml
<lh-carousel count="{{3}}" height="{{140}}" autoplay="{{3000}}" loop="{{false}}">
  <swiper-item><view class="page">Page one</view></swiper-item>
  <swiper-item><view class="page">Page two</view></swiper-item>
  <swiper-item><view class="page">Page three</view></swiper-item>
</lh-carousel>
```

## Controlled (model-value)

```xml
<lh-carousel model-value="{{current}}" count="{{3}}" height="{{140}}" bind:change="onChange"></lh-carousel>
```

```ts
Page({
  data: { current: 0 },
  onChange(event: { detail?: { value?: number } }) {
    this.setData({ current: event.detail?.value ?? 0 })
  },
})
```

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| model-value | Current page index (controlled; when not provided it runs uncontrolled) | `number` | — |
| count | Number of pages (for the custom-drawn dots; page content is written as swiper-item directly in the default slot) | `number` | `0` |
| autoplay | Autoplay interval in ms (0 / not provided = no autoplay) | `number` | `0` |
| loop | Loop wrap-around (maps to the swiper's circular) | `boolean` | `true` |
| indicator | Indicator form | `"dots" \| "none"` | `'dots'` |
| indicator-position | Indicator position | `"bottom" \| "overlay"` | `'bottom'` |
| height | Height in px | `number` | `200` |
| show-arrow | Web desktop left/right arrows (not rendered on this platform, contract slot kept only) | `boolean` | `false` |
| disabled | Disabled (grayed out and autoplay stopped) | `boolean` | `false` |
| aria-label | Accessibility name (falls back to page-number announcement when not provided) | `string` | — |

## Events

| Event | Description | Callback |
| --- | --- | --- |
| change | Page change (autoplay / gesture / programmatic current all unified in one place) | `{ value }` |
| input | Controlled page index write-back (fires alongside change when model-value is provided) | `{ value }` |

## Slots

| Slot | Description |
| --- | --- |
| default | Carousel page content: write native `swiper-item`s directly, one per page |

## Accessibility

- Root element `aria-role="region"` + `aria-roledescription="carousel"`; the accessible name comes from `aria-label` or the page-number announcement text; each dot uses `aria-label="n / total"`
