# Countdown

Real-time countdown: driven by wall-clock deltas (no drift when switching to the background); supports two modes — controlled direct display and uncontrolled self-running — with format tokens `DD / HH / mm / ss / S`. The pure logic is consumed from `@lh-ui/share/lib/core/countdown/logic`.

<div class="sim-frame">
  <div style="font-family: monospace; font-size: 20px; display: inline-flex; gap: 2px;">
    <span>01</span><span style="opacity: 0.5;">:</span><span>59</span><span style="opacity: 0.5;">:</span><span>30</span>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

```xml
<lh-countdown time="{{7200000}}"></lh-countdown>
<lh-countdown time="{{90000}}" format="mm:ss"></lh-countdown>
```

## Controlled direct display

```xml
<lh-countdown model-value="{{controlled}}" bind:change="onChange" bind:finish="onFinish"></lh-countdown>
```

```ts
Page({
  data: { controlled: 65_000 },
  onChange(event: { detail?: { value?: number } }) {
    this.setData({ controlled: event.detail?.value ?? 0 })
  },
  onFinish() {
    // Zero-reached callback
  },
})
```

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| model-value | Remaining milliseconds (controlled direct display; the component does not drive itself) | `number` | — |
| time | Uncontrolled total duration in ms (auto-start self-running after mount) | `number` | — |
| format | Format string (tokens `DD/HH/mm/ss/S`) | `string` | `'HH:mm:ss'` |
| auto-start | Automatically starts after mount in uncontrolled mode | `boolean` | `true` |
| millisecond | Refresh every frame (recommended when the millisecond digit is shown) | `boolean` | `false` |
| disabled | Disabled (grays out and pauses the countdown) | `boolean` | `false` |
| aria-label | Accessibility name (falls back to the formatted copy when omitted) | `string` | — |

## Events

| Event | Description | Callback |
| --- | --- | --- |
| change | Remaining milliseconds change (per-step callback in uncontrolled mode) | `{ value }` |
| finish | Countdown reaches zero | — |

## Accessibility

- The root element carries `aria-role="timer"`; the accessible name comes from `aria-label` or the formatted copy
