# Result

Result feedback page: status icon + title + subtitle + extra area (default slot). Class names and
default icons all go through the share core pure functions (`getResultClassNames` /
`getResultIconName` source of truth).

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 16px;">
    <div class="lh-result lh-result--success">
      <span class="lh-result__icon lh-iconfont lh-iconfont--check" style="font-size: 40px;">✔</span>
      <div class="lh-result__title">Submitted successfully</div>
      <div class="lh-result__subtitle">Your application has been submitted and will be reviewed within 3 working days</div>
    </div>
    <div class="lh-result lh-result--error">
      <span class="lh-result__icon lh-iconfont lh-iconfont--error" style="font-size: 40px;">✕</span>
      <div class="lh-result__title">Submission failed</div>
      <div class="lh-result__subtitle">Network error, please try again later</div>
    </div>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

```xml
<lh-result
  status="success"
  title="Submitted successfully"
  sub-title="Your application has been submitted and will be reviewed within 3 working days"
>
  <lh-button type="primary" bind:click="onBack">Back to home</lh-button>
</lh-result>
```

## Four statuses

```xml
<lh-result status="success" title="Success"></lh-result>
<lh-result status="warning" title="Warning"></lh-result>
<lh-result status="info" title="Information"></lh-result>
<lh-result status="error" title="Error"></lh-result>
```

When `icon` is not passed, the default icon is chosen based on the status (check / warning / error / info,
share `getResultIconName` source of truth).

## Custom icon

`icon` takes a glyph name from the icon-map (empty string = no icon):

```xml
<lh-result status="info" icon="warning" icon-size="{{48}}" title="Custom icon"></lh-result>
<lh-result status="success" icon="" title="No icon"></lh-result>
```

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| status | Status `success` / `warning` / `info` / `error` | string | `info` |
| icon | Custom icon name (a glyph in the icon-map; empty string = no icon) | string | — |
| icon-size | Icon font size (px) | number | `64` |
| title | Title | string | `''` |
| sub-title | Subtitle | string | `''` |

## Slots

| Slot | Description |
| --- | --- |
| default | Extra area (action buttons, etc.) |

## On-device degradation

- Icons only support iconfont glyphs (the MP-available subset of the share icon set);
  a custom `icon` must be a glyph name in the icon-map, otherwise it renders as an empty glyph
- aria attributes are not supported (no accessibility attribute channel on MP)
