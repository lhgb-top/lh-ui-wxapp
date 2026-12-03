# Tabbar

App-level bottom navigation: an `items`-driven sequence of tab items (icon + label + badge / dot),
with the active item controlled (`model-value`, clamped when out of range). `fixed` defaults to
`true` (z-index 1050, above navbar and below floating-panel); `placeholder` defaults to `true` to
reserve space and prevent collapse; `safe-area-inset-bottom` defaults to `true` to reserve the
bottom safe area. Routing is not integrated: switching emits `select` + `update:model-value`, and
the consumer handles `wx.switchTab` etc. in the callback.

> **Platform difference (registered)**: icons are rendered as iconfont glyph classes (MP templates
> do not support SVG, same as the lh-icon convention); the active-state icon `activeIcon` falls
> back to `icon` when omitted; the placeholder geometry is implemented on this platform (a
> `.lh-tabbar__placeholder` view, height 50px, same value as the share styles token).

<div class="sim-frame">
  <div style="padding: 12px 0;">
    <div style="display: flex; align-items: stretch; height: 50px; background: #FFFFFF; border-top: 1px solid #E5E0D8;">
      <div style="position: relative; flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; color: #2B4C7C; font-size: 12px;">
        <span class="lh-iconfont lh-iconfont--home" style="font-size: 22px; line-height: 1;"></span>
        <span>Home</span>
      </div>
      <div style="position: relative; flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; color: #5A5A5A; font-size: 12px;">
        <span class="lh-iconfont lh-iconfont--find" style="font-size: 22px; line-height: 1;"></span>
        <span>Discover</span>
        <span style="position: absolute; top: -2px; left: 50%; transform: translateX(-50%); min-width: 16px; padding: 0 4px; border-radius: 8px; background: #C45656; color: #FFF; font-size: 10px; line-height: 16px; text-align: center;">5</span>
      </div>
      <div style="position: relative; flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; color: #5A5A5A; font-size: 12px;">
        <span class="lh-iconfont lh-iconfont--message" style="font-size: 22px; line-height: 1;"></span>
        <span>Messages</span>
        <span style="position: absolute; top: 0; left: 50%; transform: translateX(4px); width: 8px; height: 8px; border-radius: 50%; background: #C45656;"></span>
      </div>
      <div style="position: relative; flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; color: #B9BDC5; font-size: 12px;">
        <span class="lh-iconfont lh-iconfont--user" style="font-size: 22px; line-height: 1;"></span>
        <span>Me</span>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect (badges and dots are absolutely positioned)</p>

## Basic usage

`items` is the tab item list, and `model-value` is the active index (controlled, clamped when out of range):

```xml
<lh-tabbar
  model-value="{{active}}"
  items="{{items}}"
  bind:select="onSelect"
  bind:update:model-value="onUpdate"
/>
```

```ts
Page({
  data: {
    active: 0,
    items: [
      { text: 'Home', icon: 'home' },
      { text: 'Discover', icon: 'find', activeIcon: 'find-fill' },
      { text: 'Messages', icon: 'message', dot: true },
      { text: 'Me', icon: 'user' },
    ],
  },
  onSelect(e) {
    const { index, item } = e.detail
    this.setData({ active: index })
    console.log('Switched to', item.text)
  },
  onUpdate(e) {
    this.setData({ active: e.detail.value })
  },
})
```

## Badge and dot

`badge` is a numeric badge (`>99` displays `99+`), and `dot` is a dot indicator; when both are
passed, `badge` takes precedence:

```xml
<lh-tabbar
  model-value="{{0}}"
  items="{{[
    { text: 'Messages', icon: 'message', badge: 120 },
    { text: 'Activity', icon: 'find', dot: true },
  ]}}"
/>
```

## Disabled item

A `disabled` item is grayed out and taps have no effect (`select` is not emitted):

```xml
<lh-tabbar
  model-value="{{0}}"
  items="{{[
    { text: 'Home', icon: 'home' },
    { text: 'Disabled', icon: 'user', disabled: true },
  ]}}"
/>
```

## Non-fixed form

When `fixed="{{false}}"` the bar renders in the document flow (no placeholder);
`safe-area-inset-bottom` controls the bottom safe-area inset:

```xml
<lh-tabbar model-value="{{0}}" items="{{items}}" fixed="{{false}}" safe-area-inset-bottom="{{false}}" />
```

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| model-value | Active item index (controlled, clamped when out of range) | number | `0` |
| items | Tab item list (see table below) | array | `[]` |
| fixed | Fixed to the bottom | boolean | `true` |
| placeholder | Reserves placeholder space when fixed to prevent collapse | boolean | `true` |
| safe-area-inset-bottom | Bottom safe-area inset | boolean | `true` |

### items entry

| Field | Description | Type |
| --- | --- | --- |
| text | Tab label | string |
| icon | Icon name (iconfont glyph name) | string |
| activeIcon | Active-state icon name (falls back to icon when omitted) | string |
| dot | Dot indicator (mutually exclusive with badge; badge takes precedence) | boolean |
| badge | Numeric badge (>99 displays as 99+; `true` displays a dot) | number / true |
| disabled | Disable this item (grayed out, not clickable) | boolean |

## Events

| Event | Description | Callback |
| --- | --- | --- |
| select | Tab switch (disabled items and repeated activation do not emit) | `{ index, item }` |
| update:model-value | Active index change (controlled channel) | `{ value }` |
