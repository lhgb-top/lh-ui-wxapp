# Popover

Tap / hover an element to pop up a bubble carrying richer content.

<div class="sim-frame">
  <div style="padding-top: 12px;">
    <span class="lh-popover__popper" style="position: static; display: inline-block; padding: 10px 14px; background: #fff; border: 1px solid #dcdfe6; border-radius: 4px; box-shadow: 0 2px 8px rgba(0,0,0,0.08);">
      <div class="lh-popover__title" style="font-weight: 600; margin-bottom: 4px;">Title</div>
      <div class="lh-popover__content">This is some popover content.</div>
    </span>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

```xml
<lh-popover title="Title" placement="top">
  <lh-button size="small">Tap to pop up</lh-button>
  <view slot="content">This is some popover content.</view>
</lh-popover>
```

The trigger goes in the default slot; the bubble content goes in the `content`
named slot. The overlay goes through root-portal + two-frame async measurement
(placement flipping + the arrow pointing at the trigger's center).

## Placement / width / arrow

```xml
<lh-popover placement="bottom" width="200"></lh-popover>
<lh-popover arrow="{{false}}"></lh-popover>
```

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| placement | Pop-up placement (share's 12 placements) | string | `top` |
| trigger | Trigger method (hover / focus degrade to tap on this platform) | string | `click` |
| width | Overlay width | string / number | — |
| title | Title | string | — |
| visible | Whether to show (controlled) | boolean | `false` |
| disabled | Disabled | boolean | `false` |
| arrow | Show the arrow | boolean | `true` |

## Slots

| Slot | Description |
| --- | --- |
| default | Trigger |
| content | Bubble content |

## Events

| Event | Description | Callback |
| --- | --- | --- |
| update:visible | Visibility change | `{ value }` |
| show / hide | Show / hide | — |
