# CircleProgress

Circular progress display: a track circle + progress arc + percentage copy inside the ring, serving scenarios such as task progress, quota usage, and loading share. Fully controlled, with no events: progress is driven entirely by `model-value`.

> **Platform difference (registered)**: this platform uses the **canvas 2d form** — MP templates do not support SVG (the share circle-progress SVG form targets the web side); the track circle and progress arc are drawn directly on `<canvas type="2d">` by the share core `drawCircleTrack` / `drawCircleArc` (context acquisition is the same as lh-chart: SelectorQuery `.node()` + dpr fallback storage); the in-ring copy is overlaid by an absolutely positioned view (`lh-circle-progress__text`), which keeps the text naturally crisp. wxml cannot call functions, so the copy / class names / accessibility attributes are pre-computed by the logic layer `createLhCircleProgressViewState` and passed straight to the template. `format` is a function prop, and MP does not support function props, so **it is not implemented on this platform** — consumers format the copy themselves by overriding the text value (e.g. via a slot or by wrapping the component); the default copy is the rounded percentage plus a percent sign.

<div class="sim-frame">
  <div style="display: flex; align-items: center; gap: 24px; padding: 12px 0;">
    <svg width="120" height="120" viewBox="0 0 120 120" role="img" aria-label="Progress ring 60%">
      <circle cx="60" cy="60" r="57" fill="none" stroke="#EDE8E0" stroke-width="6"></circle>
      <circle
        cx="60" cy="60" r="57" fill="none" stroke="#2B4C7C" stroke-width="6"
        stroke-linecap="round" stroke-dasharray="214.9 358.1" transform="rotate(-90 60 60)"
      ></circle>
      <text x="60" y="60" text-anchor="middle" dominant-baseline="central" font-size="16" font-weight="600" fill="#1D2129">60%</text>
    </svg>
    <svg width="96" height="96" viewBox="0 0 96 96" role="img" aria-label="Gradient progress ring 80%">
      <defs>
        <linearGradient id="lh-sim-circle-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#2B4C7C"></stop>
          <stop offset="0.5" stop-color="#5B8C5A"></stop>
          <stop offset="1" stop-color="#C4A35A"></stop>
        </linearGradient>
      </defs>
      <circle cx="48" cy="48" r="44" fill="none" stroke="#EDE8E0" stroke-width="5"></circle>
      <circle
        cx="48" cy="48" r="44" fill="none" stroke="url(#lh-sim-circle-grad)" stroke-width="5"
        stroke-linecap="round" stroke-dasharray="221.2 276.5" transform="rotate(-90 48 48)"
      ></circle>
      <text x="48" y="48" text-anchor="middle" dominant-baseline="central" font-size="13" font-weight="600" fill="#1D2129">80%</text>
    </svg>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect (the figure above is a structural sketch only)</p>

## Basic usage

`model-value` is a percentage from 0-100 (negative / over-100 values are clamped by share `clampPercent`):

```xml
<lh-circle-progress model-value="{{ 60 }}" />
```

## Gradient color set

When `color` is passed as an array, the first and last entries serve as the gradient endpoints (canvas 2d linear gradient, diagonal direction):

```xml
<lh-circle-progress
  model-value="{{ 75 }}"
  color="{{ ['#2B4C7C', '#5B8C5A', '#C4A35A'] }}"
/>
```

## Size / stroke / custom color

`size` is the ring diameter (canvas width and height); `stroke-width` is the stroke width; `track-color` customizes the track color — when omitted it falls back to the on-platform fallback color (same source as the styles token):

```xml
<lh-circle-progress model-value="{{ 40 }}" size="{{ 80 }}" stroke-width="{{ 4 }}" color="#B87800" />
<lh-circle-progress model-value="{{ 90 }}" size="{{ 160 }}" stroke-width="{{ 12 }}" track-color="#D9D2C7" />
```

## Counterclockwise / start angle

`clockwise` defaults to clockwise; `start-angle` takes 12 o'clock as 0 degrees, positive clockwise:

```xml
<lh-circle-progress model-value="{{ 65 }}" clockwise="{{ false }}" />
<lh-circle-progress model-value="{{ 65 }}" start-angle="{{ 90 }}" />
```

## No text

`show-text=false` adds the `--no-text` modifier (WXSS hides the text overlay):

```xml
<lh-circle-progress model-value="{{ 55 }}" show-text="{{ false }}" />
```

## Stroke linecap

`linecap` can be `butt` / `round` / `square`, defaulting to `round`:

```xml
<lh-circle-progress model-value="{{ 70 }}" linecap="butt" />
```

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| model-value | Progress percentage 0-100 (controlled, clamped to [0, 100]) | `number \| null` | `0` |
| size | Ring size in px (diameter, canvas width and height) | `number \| null` | `120` |
| stroke-width | Stroke width in px | `number \| null` | `6` |
| color | Progress color: a single color or a gradient color array (endpoints as gradient stops; falls back to the primary color when omitted) | `string \| string[]` | `''` |
| track-color | Track color (falls back to the track fallback color when omitted) | `string` | `''` |
| clockwise | Clockwise | `boolean` | `true` |
| start-angle | Start angle (degrees; 0 = 12 o'clock, positive clockwise) | `number \| null` | `0` |
| show-text | Show the default percentage copy | `boolean` | `true` |
| format | Copy formatter (**function props are not supported on MP and this is not implemented on this platform**; a placeholder for contract alignment) | `null` | `null` |
| linecap | Stroke linecap shape (butt / round / square) | `string` | `'round'` |
| label | Accessible name (falls back to the percentage copy when omitted) | `string` | `''` |

## Accessibility

The root node carries `aria-role="progressbar"` plus the `aria-valuenow` / `aria-valuemin=0` / `aria-valuemax=100` value-range semantics; `label` provides the accessible name (e.g. "Upload progress"), falling back to the percentage copy when omitted. The component emits no events.
