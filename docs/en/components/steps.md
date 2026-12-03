# Steps

A navigation bar that guides users through a process step by step.

<div class="sim-frame">
  <div style="padding-top: 12px;" class="lh-steps lh-steps--horizontal">
    <div class="lh-steps__item lh-steps__item--finish"><div class="lh-steps__head"><view class="lh-steps__icon">✓</view></div><div class="lh-steps__main"><view class="lh-steps__title">Fill in information</view></div></div>
    <div class="lh-steps__item lh-steps__item--process"><div class="lh-steps__head"><view class="lh-steps__icon">2</view></div><div class="lh-steps__main"><view class="lh-steps__title">Confirm information</view></div></div>
    <div class="lh-steps__item"><div class="lh-steps__head"><view class="lh-steps__icon">3</view></div><div class="lh-steps__main"><view class="lh-steps__title">Payment complete</view></div></div>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

```xml
<lh-steps current="{{current}}" clickable bind:change="onStepChange">
  <lh-step title="Fill in information" description="Required form fields"></lh-step>
  <lh-step title="Confirm information" description="Review the order"></lh-step>
  <lh-step title="Payment complete" description="Awaiting shipment"></lh-step>
</lh-steps>
```

For horizontally wrapped rows, the connector line after the last item in a row is removed via
`--line-last` (reported by the child item's self-measurement; if measurement fails, it degrades to
not being applied).

## Vertical

```xml
<lh-steps current="1" direction="vertical">
  <lh-step title="Create project" description="2026-11-03"></lh-step>
  <lh-step title="First release" description="2026-11-04"></lh-step>
</lh-steps>
```

## Steps.props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| current | Current step index (0-based) | number | `0` |
| direction | Direction (`horizontal` / `vertical`) | string | `horizontal` |
| clickable | Steps are clickable to switch | boolean | `false` |
| status | Status override for the current step (`process` / `finish` / `error` / `wait`) | string | — |

## Step.props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| title | Title | string | — |
| description | Description text | string | — |
| icon | Custom icon (a text glyph; defaults to `✓` / `✕` / the index) | string | — |

## Steps.events

| Event | Description | Callback |
| --- | --- | --- |
| update:current | Emitted back when clickable switching is used | `{ value }` |
| change | Triggered on clickable switching | `{ current }` |
