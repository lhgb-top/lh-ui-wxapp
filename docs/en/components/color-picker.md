# ColorPicker

Color picking: a saturation panel + hue / alpha sliders (touch-drag commits in real time) + a preset swatch palette + hex/rgb input. Color conversion / class names all run through share core pure functions (`parseColorString` / `formatColor` / `rgbToHsv` / `hsvToRgb` as the source of truth).

<div class="sim-frame">
  <div class="lh-color-picker lh-color-picker--medium">
    <span class="lh-color-picker__swatch" style="background-color: #2B4C7C;"></span>
    <span class="lh-color-picker__value">#2B4C7C</span>
  </div>
  <div style="height: 8px;"></div>
  <div class="lh-color-picker__panel" style="position: static; visibility: visible;">
    <div class="lh-color-picker__saturation" style="background-color: hsl(210, 100%, 50%);">
      <div class="lh-color-picker__saturation-pointer" style="left: 65%; top: 30%;"></div>
    </div>
    <div class="lh-color-picker__slider lh-color-picker__hue">
      <div class="lh-color-picker__slider-thumb" style="left: 58%;"></div>
    </div>
    <div class="lh-color-picker__predefine">
      <span class="lh-color-picker__predefine-item" style="background-color: #2B4C7C;"></span>
      <span class="lh-color-picker__predefine-item" style="background-color: #5B8C5A;"></span>
      <span class="lh-color-picker__predefine-item" style="background-color: #C4A35A;"></span>
      <span class="lh-color-picker__predefine-item" style="background-color: #B23A3A;"></span>
    </div>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

```xml
<lh-color-picker model-value="{{color}}" bind:change="onChange"></lh-color-picker>
```

```ts
Page({
  data: { color: '#2B4C7C' },
  onChange(event: { detail?: { value?: string } }) {
    this.setData({ color: event.detail?.value ?? '' })
  },
})
```

## Alpha / preset palette

`show-alpha` enables the alpha slider (checkerboard background); `predefine` takes an array of preset colors (hex / rgb strings, parsed by share `parseColorString`; invalid colors are skipped):

```xml
<lh-color-picker
  model-value="{{color}}"
  show-alpha="{{true}}"
  predefine="{{['#2B4C7C', '#5B8C5A', '#C4A35A']}}"
></lh-color-picker>
```

## Output format

`format` supports `hex` (default) and `rgb`; the in-panel input commits in two steps (keyboard confirm key / blur), and invalid input falls back to the current value:

```xml
<lh-color-picker format="rgb"></lh-color-picker>
```

## Touch drag

The saturation panel / sliders are isomorphic with the uniapp MP branch: touchstart records the axis and pre-measures, touchmove converts `touches[0]` against the track rect and commits in real time, and touchend closes the session.

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| model-value | Current color (hex / rgb string; empty string means unset) | string | `''` |
| format | Output format `hex` / `rgb` | string | `hex` |
| show-alpha | Alpha slider | boolean | `false` |
| predefine | Preset palette (array of hex / rgb strings) | array | `[]` |
| size | Size `small` / `medium` / `large` | string | `medium` |
| disabled | Disabled | boolean | `false` |
| clearable | Clearable | boolean | `false` |
| placeholder | Placeholder copy when unset | string | `''` |

## Events

| Event | Description | Callback |
| --- | --- | --- |
| update:model-value | Color change (real time while dragging; on submit from the input or a swatch) | `{ value }` |
| change | Color change | `{ value }` |
| clear | Cleared | — |
| visible-change | Panel visibility | `{ visible }` |

## On-device degradation

- The saturation panel background is a flat hsl color of the current hue (same as the uniapp MP branch; the "horizontal white → pure color, vertical transparent → black" two-layer gradient has no rule in share styles, so the platform does not patch the visuals on its own — left for the share side to add uniformly)
- Keyboard fine-tuning (APG slider pattern) is not adopted: MP has no keyboard events; dragging / swatches / input are authoritative
- aria attributes are not adopted (no MP accessibility attribute channel)
