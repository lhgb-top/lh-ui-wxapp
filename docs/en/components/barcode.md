# Barcode

Barcode rendering: text is encoded into a module bit array by the share core's in-house encoder (CODE128 A/B/C subset auto-selection + weighted-sum mod 103 check digit; EAN-13 includes the L/G/R encoding sets and a check digit, **zero third-party dependencies**, an in-house implementation of the standards) and then drawn on a canvas, serving product labels, tickets, and scanning scenarios. Purely controlled, event-free: rendering is driven entirely by `value`.

> **Platform difference (registered)**: this platform uses the **canvas 2d form** — mini-program templates do not support SVG (the SVG form of the share barcode styles targets the web); the module bit array produced by share core's `encodeBarcode` is drawn directly onto a `<canvas type="2d">` via `drawBarcodeToCanvas` (context retrieval is consistent with lh-qrcode: SelectorQuery `.node()` + dpr backing store); canvas width = module count × 2px (integer module width keeps bar edges crisp and scannable). **Empty-state / encoding-failure fallback**: on an empty `value` or encoding failure (CODE128 out of ASCII range / EAN13 check-digit mismatch) the component layer guards with `try/catch`, clears the canvas and warns, without blocking rendering.

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 12px 0;">
    <div style="width: 238px; height: 64px; background: #FFFFFF; position: relative;">
      <div style="position: absolute; left: 20px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 24px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 30px; top: 0; width: 4px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 38px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 44px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 50px; top: 0; width: 4px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 58px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 66px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 72px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 78px; top: 0; width: 4px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 88px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 94px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 100px; top: 0; width: 4px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 108px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 116px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 122px; top: 0; width: 4px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 130px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 140px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 146px; top: 0; width: 4px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 154px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 160px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 172px; top: 0; width: 4px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 182px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 188px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 194px; top: 0; width: 4px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 202px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 212px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
    </div>
    <div style="font-family: ui-monospace, Menlo, Consolas, monospace; font-size: 12px; color: #1F1F1F; letter-spacing: 1px;">lh-ui</div>
    <div style="font-size: 12px; line-height: 1.8; color: #4E5969;">
      <div>value: <code>lh-ui</code> (CODE128 auto-selects the best A/B/C subset)</div>
    </div>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect (the figure above is a structural sketch only)</p>

## Basic usage

`value` is the content to encode (CODE128 supports ASCII 0-127 and auto-selects the best A/B/C subset):

```xml
<lh-barcode value="lh-ui-2026" />
```

## EAN-13

With `type="EAN13"`, `value` is a 12- or 13-digit number: 12 digits get a check digit appended automatically; a 13-digit value that fails the check raises an error and falls back (empty state, without blocking rendering):

```xml
<lh-barcode value="690123456789" type="EAN13" show-text="{{true}}" />
```

## Human-readable digits

`show-text` renders the human-readable text below the barcode (for EAN-13 the full 13-digit number with the check digit; for CODE128 the original text); the monospace font is carried by a styles token:

```xml
<lh-barcode value="lh-ui" show-text="{{true}}" />
```

## Bar height and quiet zone

`height` is the bar height in px (canvas height, default 64); `margin` is the left/right quiet zone in modules (default 10):

```xml
<lh-barcode value="lh-ui" height="{{80}}" margin="{{6}}" />
```

## Foreground / background color

`color` is the bar color and `bg-color` is the background color. The canvas cannot consume `var(--lh-*)` tokens; when not provided it falls back to a literal palette sourced from the same share styles tokens:

```xml
<lh-barcode value="lh-ui" color="#B87800" bg-color="#F5F0E8" />
```

## Empty state / encoding failure

On an empty `value` or an encoding failure (CODE128 containing non-ASCII characters such as Chinese / an EAN13 check-digit mismatch), the component clears the canvas and warns, without raising an error:

```xml
<lh-barcode value="" />
```

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| value | Content to encode (for EAN13 a 12- or 13-digit number) | string | `''` |
| type | Encoding standard (`CODE128` / `EAN13`) | string | `'CODE128'` |
| height | Bar height in px (canvas height) | number | `64` |
| margin | Left/right quiet zone in modules | number | `10` |
| color | Foreground color (bar color; falls back to dark `#1D2129` when not provided) | string | `''` |
| bg-color | Background color (falls back to light `#FFFFFF` when not provided) | string | `''` |
| show-text | Human-readable digits at the bottom | boolean | `false` |

## Accessibility

The root node uses `aria-role="img"` + an `aria-label` accessible name (falls back to `value` when no text is provided). The component produces no events.
