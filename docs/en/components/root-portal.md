# RootPortal

Overlay content carrier: renders overlays outside the page node tree, solving the problem of
in-page `fixed` layers being clipped by an ancestor's `overflow` / `z-index` in the component tree.

> Overlay components such as select / cascader / date-picker / time-picker / popover / popconfirm /
> drawer already use this component internally, so you generally do not need to import it directly;
> it is only needed for custom overlays.

<div class="sim-frame">
  <div style="position: relative; height: 120px; background: rgba(0,0,0,0.35); border-radius: 8px;">
    <div style="position: absolute; top: 24px; left: 50%; transform: translateX(-50%); width: 180px; padding: 12px; background: #fff; border-radius: 6px; box-shadow: 0 4px 16px rgba(0,0,0,0.16); pointer-events: auto;">
      <div style="font-weight: 600; margin-bottom: 4px;">Overlay detached from the page tree</div>
      <div style="font-size: 12px; color: #909399;">The container lets pointer events pass through; the content restores interaction</div>
    </div>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

```xml
<lh-root-portal z-index="{{3000}}">
  <view class="my-popper" style="pointer-events: auto;">Overlay content</view>
</lh-root-portal>
```

The container is fixed to `position: fixed` full-screen with `pointer-events: none` (clicks pass
through to the page); the overlay content must restore `pointer-events: auto` on its own node to
be interactive.

## Carrier mechanism

- Base library **>= 2.25.2**: uses the WeChat native `<root-portal>`; the content is truly
  detached from the page node tree.
- Older base libraries: degrades to an in-page fixed view (not detached from the page tree;
  stacking is guaranteed by z-index).

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| z-index | Stacking order; when not passed or <= 0, the overlay module assigns an incrementing value starting from 2000 | number | `0` |

## Slots

| Slot | Description |
| --- | --- |
| default | Overlay content (handle positioning and `pointer-events: auto` yourself) |

## On-device degradation

- Base library < 2.25.2 has no native `<root-portal>`: the content is not detached from the page
  tree, so if an ancestor node has `overflow: hidden` / `transform` the overlay may still be clipped.
- No events and no style source (share has no root-portal styles; the wxss is injected by
  COMPONENT_WXSS_PATCHES of build-styles, see the AGENTS.md redline 2 exception registration).
