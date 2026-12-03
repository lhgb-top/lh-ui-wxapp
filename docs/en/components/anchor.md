# Anchor

Jumps to a specified position within the page.

<div class="sim-frame">
  <div style="padding-top: 12px;" class="lh-anchor">
    <div class="lh-anchor__list">
      <div class="lh-anchor__item"><div class="lh-anchor__link lh-anchor__link--active">Section one</div></div>
      <div class="lh-anchor__item"><div class="lh-anchor__link" style="padding-left: 12px;">Section two</div></div>
    </div>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

```xml
<lh-anchor items="{{items}}" scroll-top="{{scrollTop}}" offset="20"
  bind:change="onAnchorChange" bind:click="onAnchorClick"></lh-anchor>
<view id="section-1">Section one content</view>
<view id="section-2">Section two content</view>
```

```ts
Page({
  data: { scrollTop: 0, items: [{ id: 'section-1', title: 'Section one' }] },
  onPageScroll(event) { this.setData({ scrollTop: event.scrollTop }) },
})
```

Tapping an anchor: when `target` is provided, an `update:scrollIntoView` event is emitted for the consumer to bind to the scroll-view's `scroll-into-view`; otherwise `wx.pageScrollTo({ selector })` is the fallback. The anchor nodes live inside the consumer's page, and measurement goes through a page-level SelectorQuery.

## Nesting

`items` supports `children` nesting (levels indent automatically):

```ts
items: [{ id: 'a', title: 'A', children: [{ id: 'a1', title: 'A1' }] }]
```

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| items | Anchor list (`id` / `title` / `children`) | array | `[]` |
| target | Target scroll-view selector (when provided the event contract is used) | string | — |
| scroll-top | Scroll height injection | number | `0` |
| offset | Top offset | number | `0` |
| direction | Arrangement direction | string | `vertical` |
| smooth | Smooth scrolling (used by the page-level fallback) | boolean | `true` |

## Events

| Event | Description | Callback |
| --- | --- | --- |
| change | Active anchor change | `{ id }` |
| click | Tap an anchor link | `{ id }` |
| update:scrollIntoView | Scroll positioning contract (bind to scroll-into-view) | `{ id }` |
