# Affix

Fixes a page element within the visible area.

<div class="sim-frame">
  <div style="padding-top: 12px;">
    <span class="lh-affix lh-affix--fixed" style="top: 0px; width: 180px; height: 32px;">
      <span style="display: inline-block; padding: 4px 12px; font-size: 13px; color: #fff; background: var(--lh-primary-color, #6a8eff); border-radius: 4px;">Top-fixed affix</span>
    </span>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage (page-level scrolling)

```xml
<lh-affix offset-top="60" scroll-top="{{scrollTop}}" bind:change="onAffixChange">
  <view>Top-fixed affix</view>
</lh-affix>
```

```ts
Page({
  data: { scrollTop: 0 },
  onPageScroll(event) { this.setData({ scrollTop: event.scrollTop }) },
})
```

`scrollTop` is injected by the consumer (page scrolling via `onPageScroll`; scroll-view via `detail.scrollTop` from `bindscroll`). Placeholder measurement uses createSelectorQuery: when fixed the placeholder is measured, otherwise the element itself (to avoid a feedback deadlock).

## Fix to bottom

```xml
<lh-affix offset-bottom="80" scroll-top="{{scrollTop}}"></lh-affix>
```

When `offset-bottom > 0` the fix-to-bottom branch takes over (takes precedence over offset-top).

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| offset-top | Offset from the top | number | `0` |
| offset-bottom | Offset from the bottom (>0 fixes to bottom) | number | `0` |
| target | Scroll container selector (not effective on this platform, API alignment only) | string | — |
| scroll-top | Scroll height injection (drives the decision) | number | `0` |

## Events

| Event | Description | Callback |
| --- | --- | --- |
| change | Fixed state change | `{ fixed }` |

::: tip On-device degradation
The IntersectionObserver optimization path is not supported on MP; everything runs on scroll-driven measurement; `target` (the H5 scroll container selector) is not effective on this platform.
:::
