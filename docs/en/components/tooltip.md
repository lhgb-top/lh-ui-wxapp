# Tooltip

Pops up a text tooltip when the target element is tapped / long-pressed.

<div class="sim-frame">
  <div style="padding-top: 12px;">
    <span class="lh-tooltip__popper lh-tooltip__popper--dark" style="position: static; display: inline-block; padding: 6px 10px; background: #303133; color: #fff; border-radius: 4px; font-size: 12px;">
      <span class="lh-tooltip__content">This is a tooltip text</span>
    </span>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

```xml
<lh-tooltip content="This is a tooltip text" placement="top">
  <lh-button size="small">Top tooltip</lh-button>
</lh-tooltip>
```

Tap and long-press share the same show/hide guard; the trigger root is fixed to inline-block and
shrinks to the content width.

## Max width

```xml
<lh-tooltip content="When the text is long, max-width compresses it and wraps." max-width="160"></lh-tooltip>
```

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| content | Text | string | — |
| placement | Popup placement (share's 12 placements) | string | `top` |
| trigger | Trigger method (on platform: click / long-press; hover degrades to click) | string | `click` |
| max-width | Maximum width | string / number | — |
| disabled | Disabled | boolean | `false` |

## Slots

| Slot | Description |
| --- | --- |
| default | Trigger |

## Events

| Event | Description | Callback |
| --- | --- | --- |
| visible-change | Visibility change (a single event, not split into show/hide) | `{ visible }` |

::: tip On-device degradation
The effect is fixed to dark (same as the uniapp platform); show/hide delays apply only to H5
hover/focus — click responds immediately.
:::
