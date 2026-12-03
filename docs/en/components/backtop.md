# BackTop

Returns to the top of the page in one tap.

<div class="sim-frame">
  <div style="position: relative; height: 80px; padding-top: 12px;">
    <span class="lh-backtop lh-backtop--visible" style="position: absolute; right: 40px; bottom: 40px;">
      <span class="lh-iconfont lh-iconfont--arrow-up"></span>
    </span>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

```xml
<lh-backtop scroll-top="{{scrollTop}}" visibility-height="200" bind:click="onBackTopTap"></lh-backtop>
```

```ts
Page({
  data: { scrollTop: 0 },
  onPageScroll(event) { this.setData({ scrollTop: event.scrollTop }) },
})
```

Tap to return to top: when `target` is provided, `update:scrollTop(0)` is emitted for the consumer to bind to the scroll-view's `scroll-top`; otherwise `wx.pageScrollTo` is the fallback. The show/hide transition uses staged classes + setTimeout (no reliable transitionend).

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| target | Target scroll-view selector (when provided the event contract is used) | string | — |
| scroll-top | Scroll height injection (drives visibility) | number | `0` |
| visibility-height | Visibility threshold | number | `200` |
| right | Distance from the right in px | number | `40` |
| bottom | Distance from the bottom in px | number | `40` |
| smooth | Smooth scrolling | boolean | `true` |

## Events

| Event | Description | Callback |
| --- | --- | --- |
| click | Tap to return to top | — |
| scrollend | Fires with a 150ms debounce after scrolling stops | `{ scrollTop }` |
| update:scrollTop | Return-to-top scroll contract (bind to scroll-top) | `{ value }` |

## Slots

| Slot | Description |
| --- | --- |
| default | Custom content (defaults to the iconfont up arrow) |
