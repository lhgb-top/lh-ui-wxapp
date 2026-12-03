# Qrcode

QR code rendering: the text goes through an in-house pure-JS encoder (a complete
ISO/IEC 18004 pipeline: UTF-8 byte mode → Reed-Solomon error correction → optimal
selection among 8 masks → format / version information, with full support for
versions 1-40 and **zero third-party dependencies**) that encodes it into a module
matrix drawn on a canvas, serving scenarios such as URL sharing, tickets, and login
codes. Purely controlled, event-free: rendering is driven entirely by `value`.

> **Platform difference (registered)**: this platform uses the **canvas 2d form** —
> mini-program templates do not support SVG (the SVG / img forms of the share qrcode
> styles target the web); the module matrix produced by share core's `encodeQrcode`
> is drawn directly onto a `<canvas type="2d">` via `drawQrcodeToCanvas` (context
> retrieval is consistent with lh-chart / lh-circle-progress: SelectorQuery `.node()`
> + dpr backing store); wxml cannot call functions, so the canvas size / accessibility
> label are precomputed by the logic layer's `createLhQrcodeViewState` and passed
> straight to the template. **Empty-state / over-capacity fallback**: on an empty
> `value` or text exceeding the v40-H capacity (the encoder raises), the component
> layer guards with `try/catch`, clears the canvas (`clearRect`) and warns, without
> blocking rendering.

<div class="sim-frame">
  <div style="display: flex; align-items: flex-start; gap: 24px; padding: 12px 0;">
    <div style="width: 120px; height: 120px; background: #FFFFFF; border: 1px solid #E5E0D8; border-radius: 4px; position: relative; overflow: hidden;">
      <div style="position: absolute; inset: 8px; background:
        repeating-conic-gradient(#1D2129 0% 25%, #FFFFFF 0% 50%) 0 0/12px 12px;"></div>
      <div style="position: absolute; top: 14px; left: 14px; width: 26px; height: 26px; background: #FFFFFF; border: 6px solid #1D2129;"></div>
      <div style="position: absolute; top: 14px; right: 14px; width: 26px; height: 26px; background: #FFFFFF; border: 6px solid #1D2129;"></div>
      <div style="position: absolute; bottom: 14px; left: 14px; width: 26px; height: 26px; background: #FFFFFF; border: 6px solid #1D2129;"></div>
      <div style="position: absolute; top: 20px; left: 20px; width: 14px; height: 14px; background: #1D2129;"></div>
      <div style="position: absolute; top: 20px; right: 20px; width: 14px; height: 14px; background: #1D2129;"></div>
      <div style="position: absolute; bottom: 20px; left: 20px; width: 14px; height: 14px; background: #1D2129;"></div>
    </div>
    <div style="flex: 1; min-width: 0; padding-top: 4px;">
      <div style="font-size: 13px; line-height: 1.8; color: #4E5969;">
        <div>value: <code>https://www.lhgb.top</code></div>
        <div>Error correction level: M (default)</div>
        <div>Version: auto (5 bytes → v1)</div>
        <div>Quiet zone: 4 modules (spec minimum)</div>
        <div>Encoder: in-house pure JS, zero third-party dependencies</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect (the figure above is a structural sketch only)</p>

## Basic usage

`value` is the text to encode (UTF-8; Chinese is supported). The error correction
level defaults to `M`; the version is automatically chosen as the smallest one that
fits; the quiet zone defaults to 4 modules:

```xml
<lh-qrcode value="https://www.lhgb.top" />
```

## Error correction level

`level` accepts `L` / `M` / `Q` / `H`; the higher the level, the stronger the damage
resistance (a denser matrix for the same content):

```xml
<lh-qrcode value="https://www.lhgb.top" level="H" />
```

## Fixed version

`version` is 1-40 (0 = automatically choose the smallest version that fits). With a
fixed version, content smaller than the capacity is also rendered at the specified
version:

```xml
<lh-qrcode value="https://www.lhgb.top" version="{{ 10 }}" />
```

## Quiet zone

`margin` is the number of quiet-zone modules (the spec minimum is 4; the default is
4):

```xml
<lh-qrcode value="https://www.lhgb.top" margin="{{ 8 }}" />
```

## Foreground / background color

`color` is the module color and `bg-color` is the background color. The canvas
cannot consume `var(--lh-*)` tokens; when not provided it falls back to a literal
palette sourced from the same share styles tokens:

```xml
<lh-qrcode value="https://www.lhgb.top" color="#B87800" bg-color="#F5F0E8" />
```

## Size

`size` is the canvas width / height in px (default 120); the per-module pixels scale
proportionally with the size:

```xml
<lh-qrcode value="https://www.lhgb.top" size="{{ 180 }}" />
```

## Empty state / over capacity

On an empty `value` or text exceeding the v40-H capacity (about 1.2KB UTF-8), the
component clears the canvas and warns, without raising an error:

```xml
<lh-qrcode value="" />
```

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| value | Text to encode (UTF-8, Chinese supported; an empty string = empty state, clears the canvas) | `string` | `''` |
| level | Error correction level (L / M / Q / H) | `string` | `'M'` |
| version | Version 1-40 (0 = automatically choose the smallest that fits; illegal values fall back to 0) | `number \| null` | `0` |
| margin | Quiet-zone modules (spec minimum 4; illegal values fall back to 4) | `number \| null` | `4` |
| color | Foreground color (module color; falls back to dark `#1D2129` when not provided) | `string` | `''` |
| bg-color | Background color (falls back to light `#FFFFFF` when not provided) | `string` | `''` |
| size | Canvas size in px (canvas width and height) | `number \| null` | `120` |
| label | Accessible name (falls back to value when not provided) | `string` | `''` |

## Accessibility

The root node carries `aria-role="img"` + an `aria-label` accessible name; `label`
provides a custom name (for example "lh-ui official site QR code"), falling back to
`value` when not provided. The component produces no events.
