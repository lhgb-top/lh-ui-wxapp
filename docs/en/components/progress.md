# Progress

Displays operation progress: a linear track + a percentage label.

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 16px; padding-top: 12px;">
    <div class="lh-progress">
      <div class="lh-progress__bar" style="height: 6px;">
        <div class="lh-progress__bar-inner" style="width: 30%; background-color: var(--lh-primary-color);"></div>
      </div>
      <div class="lh-progress__text">30%</div>
    </div>
    <div class="lh-progress">
      <div class="lh-progress__bar" style="height: 6px;">
        <div class="lh-progress__bar-inner" style="width: 100%; background-color: var(--lh-success-color);"></div>
      </div>
      <div class="lh-progress__text">100%</div>
    </div>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

```xml
<lh-progress percentage="30"></lh-progress>
<lh-progress percentage="60"></lh-progress>
<lh-progress percentage="100"></lh-progress>
```

## Status

```xml
<lh-progress percentage="80" status="success"></lh-progress>
<lh-progress percentage="70" status="warning"></lh-progress>
<lh-progress percentage="50" status="exception"></lh-progress>
```

`percentage` is automatically treated as `success` when it reaches 100.

## Custom color and stroke width

```xml
<lh-progress percentage="45" color="#6a8eff"></lh-progress>
<lh-progress percentage="45" stroke-width="12"></lh-progress>
```

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| percentage | Progress percentage (0-100, automatically clamped) | number | `0` |
| type | Type (`circle` degrades to `line` on this platform) | string | `line` |
| status | Status (`normal` / `success` / `warning` / `exception`) | string | `normal` |
| color | Progress bar color (string; the function form is not supported on this platform) | string | — |
| stroke-width | Stroke width (px) | number | `6` |
| width | Circle canvas width (not consumed by the line form) | number | `126` |
| show-text | Show the text | boolean | `true` |

::: tip On-device degradation
Mini-program templates do not support SVG, so `type="circle"` degrades to a line
render (consistent with the uniapp mini-program side); custom text formatting
(`format`) and function colors (`color`) are not supported because data bindings
cannot carry functions.
:::
