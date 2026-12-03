# Spinner

A lightweight spinning loading indicator: a view + border ring (no SVG on the mini-program end).

<div class="sim-frame">
  <div style="display: flex; gap: 24px; align-items: center; padding-top: 12px;">
    <span class="lh-spinner lh-spinner--small" style="width: 16px; height: 16px;"></span>
    <span class="lh-spinner lh-spinner--medium" style="width: 24px; height: 24px;"></span>
    <span class="lh-spinner lh-spinner--large" style="width: 32px; height: 32px; color: #6a8eff;"></span>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

```xml
<lh-spinner></lh-spinner>
```

## Size

```xml
<lh-spinner size="mini"></lh-spinner>
<lh-spinner size="small"></lh-spinner>
<lh-spinner size="medium"></lh-spinner>
<lh-spinner size="large"></lh-spinner>
<lh-spinner size="x-large"></lh-spinner>
```

## Color

```xml
<lh-spinner color="#6a8eff"></lh-spinner>
```

When `color` is not passed it follows the text color (inherited via `currentColor`), so it can be
mixed inline with text.

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| size | Size (`mini` / `small` / `medium` / `large` / `x-large`) | string | `medium` |
| color | Color (an empty string follows the text color) | string | — |
