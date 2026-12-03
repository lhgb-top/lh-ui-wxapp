# Navbar

App-level top navigation: a center title + left / right actions (text and icons can
show together). When fixed to the top it automatically places a placeholder to
prevent collapse (placeholder height 44px, the same value as the styles token). The
`left-click` / `right-click` events are thrown by the inner `catchtap`; the consumer
performs navigation actions such as `wx.navigateBack` in the callback.

> **Platform difference (registered)**: fixed and the placeholder geometry are
> implemented on this platform (the share styles `--fixed` modifier + the
> `.lh-navbar__placeholder` placeholder view); placeholder defaults to following
> fixed (normalized by share `resolveNavbarProps`).

<div class="sim-frame">
  <div style="padding: 12px 0;">
    <div style="display: flex; align-items: center; height: 44px; padding: 0 16px; border-bottom: 1px solid #C9CDD4; background: #FFFFFF;">
      <div style="display: flex; align-items: center; gap: 4px; min-width: 0; color: #5A5A5A; font-size: 14px;">
        <span class="lh-iconfont lh-iconfont--arrow-left" style="font-size: 20px;"></span>
        <span>Back</span>
      </div>
      <div style="flex: 1; text-align: center; font-size: 16px; font-weight: 500; color: #1F1F1F; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">lh-ui component library</div>
      <div style="display: flex; align-items: center; gap: 4px; min-width: 0; color: #5A5A5A; font-size: 14px;">
        <span>Settings</span>
        <span class="lh-iconfont lh-iconfont--setting" style="font-size: 20px;"></span>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

`title` is the center title; `left-text` / `left-icon` and `right-text` /
`right-icon` render the corresponding action area when any of them is non-empty:

```xml
<lh-navbar title="lh-ui component library" left-text="Back" left-icon="arrow-left" />
```

## Left / right action events

The action area's `catchtap` throws `left-click` / `right-click` (empty detail):

```xml
<lh-navbar
  title="Details"
  left-text="Back"
  right-icon="setting"
  bind:left-click="onBack"
  bind:right-click="onSetting"
/>
```

```ts
Page({
  onBack() {
    wx.navigateBack({ delta: 1 })
  },
  onSetting() {
    wx.navigateTo({ url: '/pages/setting/setting' })
  },
})
```

## Fixed to top and placeholder

`fixed` pins to the top (z-index 1000, below floating-panel and the overlay stack);
`placeholder` defaults to following `fixed` (a placeholder to prevent collapse); an
explicit `placeholder="{{false}}"` skips the placeholder (you manage the layout
yourself):

```xml
<lh-navbar title="Pinned top" fixed="{{true}}" />
<!-- Equivalent to -->
<lh-navbar title="Pinned top" fixed="{{true}}" placeholder="{{true}}" />
```

## Bottom divider

`bordered` defaults to `true` (bottom divider); `bordered="{{false}}" turns it off:

```xml
<lh-navbar title="No divider" bordered="{{false}}" />
```

## Custom title slot

When `title` is not provided, the default slot carries the title area content:

```xml
<lh-navbar left-icon="arrow-left">
  <view style="display: flex; align-items: center; gap: 4px;">
    <text>Custom title</text>
  </view>
</lh-navbar>
```

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| title | Center title | string | `''` |
| left-text | Left button text (can show together with left-icon) | string | `''` |
| left-icon | Left icon name (iconfont glyph name) | string | `''` |
| right-text | Right button text (can show together with right-icon) | string | `''` |
| right-icon | Right icon name (iconfont glyph name) | string | `''` |
| bordered | Bottom divider | boolean | `true` |
| fixed | Fixed to top | boolean | `false` |
| placeholder | Placeholder when fixed to prevent collapse (defaults to the same as fixed) | boolean | — |

## Slots

| Slot | Description |
| --- | --- |
| default | Title area (takes effect when title is not provided) |

## Events

| Event | Description | Callback |
| --- | --- | --- |
| left-click | Left action tap (rendered behind the showLeft gate) | — |
| right-click | Right action tap (rendered behind the showRight gate) | — |
