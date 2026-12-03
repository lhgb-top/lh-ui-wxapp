# Signature

Signature canvas: stylus strokes are smoothed in real time via quadratic Bezier curves
(incremental drawing), with support for undo, clear, eraser and exporting a temporary image;
it serves scenarios such as handwritten signatures on forms and confirmation receipts.
Canvas 2d form; strokes are driven by the share core/signature pure functions.

> **Platform differences (registered)**: this end uses the **canvas 2d form** — the mini-program
> platform only has touch events (no pointer events), `touches[0].clientX/Y` are viewport
> coordinates, and the component layer first subtracts the canvas layout offset to normalize into
> the canvas coordinate system (the ctx is already scaled by dpr; the physical-pixel conversion is
> carried by ctx.scale, the same approach as lh-chart / lh-qrcode); wxml cannot call functions, so
> the canvas height / empty state / accessibility labels are precomputed by the logic layer's
> `createLhSignatureViewState` and passed straight into the template. **Export contract**: canvas
> 2d has no synchronous `toDataURL`; the on-device `toDataURL(type?, quality?)` exports
> asynchronously via `wx.canvasToTempFilePath`, and the result is passed back through the `export`
> event as `{ url, tempFilePath }` (failures emit a warning instead of throwing).

<div class="sim-frame">
  <div style="padding: 12px 0;">
    <div style="position: relative; width: 100%; height: 160px; border: 1px solid #C9CDD4; border-radius: 4px; background: #FFFFFF; overflow: hidden;">
      <div style="position: absolute; left: 12%; right: 12%; top: 60%; border-top: 1px dashed #E5E6EB;"></div>
      <div style="position: absolute; left: 14%; top: 34%; width: 30%; height: 2px; border-radius: 2px; background: #1D2129; transform: rotate(-8deg);"></div>
      <div style="position: absolute; left: 38%; top: 38%; width: 22%; height: 2px; border-radius: 2px; background: #1D2129; transform: rotate(6deg);"></div>
      <div style="position: absolute; left: 58%; top: 30%; width: 18%; height: 2px; border-radius: 2px; background: #1D2129; transform: rotate(-14deg);"></div>
      <div style="position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; color: #86909C; font-size: 14px;">
        Please sign
      </div>
    </div>
    <div style="display: flex; gap: 8px; margin-top: 8px;">
      <span style="font-size: 12px; color: #4E5969;">Line width 3 · height 200 · guideline</span>
    </div>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect (the figure above is only a structural sketch)</p>

## Basic usage

Default line width 3, canvas height 200 (width is 100%, determined by the parent container). Call
component methods via `selectComponent`: `undo()` to undo, `clear()` to clear, `isEmpty()` to
check for emptiness, `toDataURL(type?, quality?)` to export:

```xml
<lh-signature id="sig"></lh-signature>
```

```ts
const sig = this.selectComponent('#sig')
sig.undo()                      // Undo the last stroke
sig.clear()                     // Clear the canvas
sig.isEmpty()                   // Whether the canvas is empty
sig.toDataURL('image/png', 1)   // Async export -> the url is received via bind:export
```

## Guideline

`guideline` enables the baseline dashed line (positioned at the lower 2/3 of the canvas, aligned
with Chinese signature habits):

```xml
<lh-signature guideline />
```

## Custom pen color / line width / background color

The canvas cannot consume `var(--lh-*)` tokens; when not passed, it falls back to a literal color
palette sourced from the same tokens as share styles (pen color `#1D2129`, background `#FFFFFF`):

```xml
<lh-signature pen-color="#B87800" line-width="{{ 5 }}" background-color="#F5F0E8" />
```

## Height

`height` is the canvas height in px (default 200; invalid values fall back to 200):

```xml
<lh-signature height="{{ 120 }}" />
```

## Eraser

`eraser` enables erase mode: subsequent strokes erase existing strokes along the path using
`destination-out` compositing (undo / redraw replays according to the compositing mode):

```xml
<lh-signature eraser />
```

## Disabled

`disabled` disables drawing (applies the `--disabled` modifier; touch is not responsive):

```xml
<lh-signature disabled />
```

## Events

| Event | Description | Callback |
| --- | --- | --- |
| `start` | Stylus down (touchstart) | `{ point: { x, y } }` (canvas coordinates) |
| `signing` | Stylus moving (touchmove) | `{ point: { x, y } }` |
| `end` | Stylus up (touchend) | `{ point: { x, y } }` (the latest point) |
| `export` | `toDataURL` export completed | `{ url, tempFilePath }` |

```xml
<lh-signature bind:start="onStart" bind:signing="onSigning" bind:end="onEnd" bind:export="onExport" />
```

## Methods

| Method | Description | Return |
| --- | --- | --- |
| `toDataURL(type?, quality?)` | Export a temporary image (asynchronous; the result is passed back via the `export` event; type supports `image/png` / `image/jpeg`) | `void` |
| `clear()` | Clear the canvas | `void` |
| `undo()` | Undo the last stroke (a no-op on an empty snapshot) | `void` |
| `isEmpty()` | Whether the canvas is empty | `boolean` |

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| pen-color | Pen color (falls back to the dark color `#1D2129` when not passed) | `string` | `''` |
| line-width | Line width (invalid values fall back to 3) | `number \| null` | `3` |
| background-color | Background color (falls back to the light color `#FFFFFF` when not passed) | `string` | `''` |
| disabled | Disable drawing | `boolean` | `false` |
| guideline | Guideline baseline | `boolean` | `false` |
| height | Canvas height in px (invalid values fall back to 200) | `number \| null` | `200` |
| eraser | Eraser mode | `boolean` | `false` |

## Accessibility

The root node has `aria-role="img"` + `aria-label="Sign"`; the empty-state placeholder
`lh-signature__placeholder` shows "Please sign" when there are no strokes. The component is
internal-state with no controlled prop: strokes are driven entirely by touch.
