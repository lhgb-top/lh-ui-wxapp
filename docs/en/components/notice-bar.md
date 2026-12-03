# NoticeBar

Marquee announcement: when the content overflows the container it scrolls
horizontally (entering from the right edge, exiting at the left edge, looping
seamlessly); a static mode and multi-line stacking are also supported. With
`closeable`, the close button throws `close` and the bar hides internally; the
`replay` method can replay it (throwing `replay` and re-measuring to start).

> **Platform difference (registered)**: on MP the scrolling is **setData-driven** —
> the web trio uses CSS animation / rAF, while this platform advances
> `speed` × 30 / 1000 px every 30ms tick; the geometry (whether scrolling is needed,
> the single-round duration, the number of looped text copies) is all computed by
> the share core/notice-bar pure functions. **Multi-line copy (separated by `\n`)
> is stacked statically**; scrolling is driven only in the single-line scenario
> (multi-line scrolling has no screen-reading value on narrow screens; registered
> as the on-platform policy).

<div class="sim-frame">
  <div style="display: flex; align-items: center; min-height: 36px; padding: 0 16px; background: #FDF6EC; color: #B8813B; font-size: 14px;">
    <span class="lh-iconfont lh-iconfont--notification" style="flex: 0 0 auto; margin-right: 4px; font-size: 16px; line-height: 1;"></span>
    <span style="flex: 1 1 auto; min-width: 0; height: 20px; overflow: hidden; white-space: nowrap; line-height: 20px;">
      <span style="display: inline-block;">System notice: five new component family members have been added to the lh-ui family. Give them a try.</span>
    </span>
    <span class="lh-iconfont lh-iconfont--close" style="flex: 0 0 auto; margin-left: 4px; font-size: 16px; line-height: 1;"></span>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect (scrolling is a runtime behavior)</p>

## Basic usage

`text` is the announcement copy; `mode` defaults to `roll` (scrolls when the content
overflows; speed 60px/s, first-play delay 1000ms):

```xml
<lh-notice-bar text="System notice: five new component family members have been added to the lh-ui family. Give them a try." />
```

## Left icon and close button

`left-icon` is the announcement icon name (an iconfont glyph name); `closeable`
renders the close button on the right, and a tap throws `close` after which the
component hides internally:

```xml
<lh-notice-bar
  text="Closable notice"
  left-icon="notification"
  closeable="{{true}}"
  bind:close="onClose"
/>
```

## Static mode

With `mode="none"` the content is displayed statically (the roll mode is also
static when the content does not overflow):

```xml
<lh-notice-bar text="Static notice" mode="none" />
```

## Speed and first-play delay

`speed` is the scroll speed (px/s); `delay` is the first-play delay (ms):

```xml
<lh-notice-bar text="{{text}}" speed="{{40}}" delay="{{500}}" />
```

## Replay

Get the component instance via `selectComponent` and call the `replay` method
(throws the `replay` event and re-measures to start scrolling):

```xml
<lh-notice-bar id="notice" text="{{text}}" closeable="{{true}}" bind:replay="onReplay" />
```

```ts
Page({
  onReplay() {
    console.log('Replay')
  },
  replay() {
    this.selectComponent('#notice').replay()
  },
})
```

## Multi-line copy

Copy separated by `\n` is stacked line by line statically (registered as the
on-platform policy; no scrolling):

```xml
<lh-notice-bar text="{{'Notice line one\nNotice line two'}}" mode="none" />
```

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| text | Announcement copy (when multi-line separated by `\n`, rendered line by line) | string | `''` |
| mode | Announcement mode (`roll` marquee / `none` static) | string | `'roll'` |
| speed | Scroll speed px/s | number | `60` |
| delay | First-play delay in ms | number | `1000` |
| closeable | Close button on the right | boolean | `false` |
| left-icon | Left announcement icon name (iconfont glyph name) | string | `''` |

## Events

| Event | Description | Callback |
| --- | --- | --- |
| close | Close button tap (hides internally) | — |
| replay | Replay (triggered by the `replay` instance method) | — |
