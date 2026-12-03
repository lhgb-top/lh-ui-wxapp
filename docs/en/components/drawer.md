# Drawer

An overlay that slides in from a screen edge, hosting detailed actions.

<div class="sim-frame">
  <div style="padding-top: 12px;">
    <span class="lh-drawer__mask" style="display: inline-block; position: static; background: rgba(0,0,0,0.3); padding: 8px 16px; border-radius: 4px; color: #fff;">Mask</span>
    <span class="lh-drawer lh-drawer--right" style="display: inline-block; margin-left: 16px; padding: 8px 16px; background: #fff; border: 1px solid #dcdfe6; border-radius: 4px;">Right panel</span>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

```xml
<lh-button bind:click="open">Open drawer</lh-button>
<lh-drawer model-value="{{visible}}" title="Title" bind:update:model-value="onClose">
  <view>Drawer content</view>
  <view slot="footer">Footer buttons</view>
</lh-drawer>
```

```ts
Page({
  data: { visible: false },
  open() { this.setData({ visible: true }) },
  onClose() { this.setData({ visible: false }) },
})
```

`model-value` is controlled; changes are passed back via `update:model-value`. Enter / leave transitions are carried by a phase-class + setTimeout state machine (300ms, aligned with the share scss durations).

## Direction and size

```xml
<lh-drawer direction="left" size="60%"></lh-drawer>
```

Directions `right` / `left` / `top` / `bottom`; for left / right the size is the width and for top / bottom the height; numbers are converted to px.

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| model-value | Whether to show (controlled) | boolean | `false` |
| title | Title | string | — |
| direction | Direction | string | `right` |
| size | Panel size | string / number | `30%` |
| mask-closable | Close on mask tap | boolean | `true` |
| show-close | Show the close button | boolean | `true` |
| lock-scroll | Lock scroll chaining | boolean | `true` |
| close-on-esc | Close on ESC (no ESC on this platform; the declaration is ignored) | boolean | `true` |

## Slots

| Slot | Description |
| --- | --- |
| default | Drawer body |
| footer | Footer |

## Events

| Event | Description | Callback |
| --- | --- | --- |
| update:model-value | Visibility change | `{ value }` |
| open | Open (model-value false→true) | — |
| close | Close | `{ reason }` |
