# Watermark

A watermark: a tiled layer overlaid on protected content (`pointer-events:none` + selection
prevention). Two modes: text and image.

> **Platform difference (registered)**: this platform uniformly uses the **CSS grid tiling**
> form (same as the uniapp convention, no canvas tile) — view grid cells + transform rotate
> tiling, with the tile position calculation running through the share core
> `layoutWatermarkCells` pure function, and the container size measured via
> createSelectorQuery in the component scope; the web trio uses a canvas dataURL background
> tile.

<div class="sim-frame">
  <div style="position:relative;min-height:120px;border:1px solid #e5e6eb;border-radius:8px;">
    <div style="padding:12px;">Protected content</div>
    <div style="position:absolute;inset:0;overflow:hidden;pointer-events:none;opacity:0.15;">
      <div style="position:absolute;left:20px;top:16px;transform:rotate(-22deg);font-size:14px;color:#1d2129;">lh-ui family</div>
      <div style="position:absolute;left:120px;top:76px;transform:rotate(-22deg);font-size:14px;color:#1d2129;">lh-ui family</div>
    </div>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

```xml
<lh-watermark content="lh-ui family" font-size="{{16}}" gap-x="{{120}}">
  <view class="content">
    <text>Protected content: the watermark overlays this area without blocking interaction.</text>
  </view>
</lh-watermark>
```

## Image watermark and fullscreen

`image` takes precedence over `content`; `fullscreen` covers the viewport (fixed positioning):

```xml
<lh-watermark image="/logo.png" opacity="{{0.2}}" fullscreen="{{true}}" />
```

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| content | Watermark text (multiple lines separated by `\n`); takes effect when image is not passed | `string` | `''` |
| image | Watermark image URL; takes precedence over content when passed | `string` | `''` |
| opacity | Overall opacity (0-1) | `number` | `0.15` |
| rotate | Cell tile rotation angle | `number` | `-22` |
| gap-x | Horizontal gap px | `number` | `100` |
| gap-y | Vertical gap px (defaults to gap-x when omitted) | `number` | — |
| font-size | Text font size px (defaults to the watermark.fontSize token when omitted) | `number` | — |
| font-color | Text color (defaults to the color.text.primary token when omitted) | `string` | — |
| z-index | Watermark layer z-index (defaults to the zIndex.normal token when omitted) | `number` | — |
| fullscreen | `true` covers the full screen; `false` is absolutely positioned relative to the nearest positioned parent | `boolean` | `false` |
| disabled | Disable the watermark (the watermark layer is not rendered) | `boolean` | `false` |

## Slots

| Slot | Description |
| --- | --- |
| default | Protected content (the watermark overlays on top of it) |

## Accessibility

The watermark layer is `aria-hidden="true"`; the root node has `aria-role="region"` +
`aria-label`.
