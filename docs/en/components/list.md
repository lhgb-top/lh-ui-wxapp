# List

Bottom-reach auto-loading (paginated streaming): backed by a `scroll-view`
(`scroll-y` + `lower-threshold` + `bindscrolltolower`); the state machine and the
bottom-reach gate consume `@lh-ui/share/lib/core/list/logic`; the loading indicator
embeds `lh-spinner`, and the finished / error copy comes from the share locale pack.

<div class="sim-frame">
  <div style="height: 160px; overflow-y: auto; border: 1px solid #e5e6eb; border-radius: 8px;">
    <div style="min-height: 48px; padding: 0 16px; display: flex; align-items: center; border-bottom: 1px solid #e5e6eb;">Landscape No.1</div>
    <div style="min-height: 48px; padding: 0 16px; display: flex; align-items: center; border-bottom: 1px solid #e5e6eb;">Flowers and birds No.2</div>
    <div style="min-height: 48px; padding: 0 16px; display: flex; align-items: center; border-bottom: 1px solid #e5e6eb;">Figures No.3</div>
    <div style="min-height: 48px; padding: 0 16px; display: flex; align-items: center; color: #86909c;">No more data</div>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

> **Platform difference (registered)**: the scroll carrier is the component's own
> `scroll-view` (the `height` prop specifies the container height); page-level
> scrolling scenarios are driven by the consuming page's own `onReachBottom` (the
> component works in a controlled manner). `empty-text` / the empty slot does not
> take effect on this platform because the content count is unavailable (the
> mini-program runtime cannot get the default slot's child node list); if you need
> an empty state, use `finished` + a self-rendered `lh-empty`.

## Basic usage

```xml
<lh-list
  height="{{240}}"
  loading="{{loading}}"
  finished="{{finished}}"
  error="{{error}}"
  bindload="onLoadMore"
>
  <view wx:for="{{items}}" wx:key="*this" class="row">
    <text>{{item}}</text>
  </view>
</lh-list>
```

```ts
Page({
  data: { items: ['Landscape No.1', 'Flowers and birds No.2'], loading: false, finished: false, error: false },
  onLoadMore() {
    if (this.data.loading || this.data.finished || this.data.error) return
    this.setData({ loading: true })
    setTimeout(() => {
      // Data fetched: append items and set loading=false; set finished=true when done; set error=true on failure
      this.setData({ items: this.data.items.concat(['Figures No.3']), loading: false })
    }, 800)
  },
})
```

## Failure retry

In the `error` state the bottom renders "Load failed, tap to retry"; after a tap the
component writes back `update:error` and re-triggers `load` (the consumer fetches
the data).

```xml
<lh-list height="{{200}}" error="{{error}}" bindload="onLoadMore">
  <view wx:for="{{items}}" wx:key="*this" class="row"><text>{{item}}</text></view>
</lh-list>
```

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| loading | Loading (renders the loading slot at the bottom; bottom-reach is not triggered again while loading) | `boolean` | `false` |
| finished | All loaded (renders "No more data" at the bottom; stops the bottom-reach listener) | `boolean` | `false` |
| error | Load failed (renders the retry entry at the bottom; a tap re-triggers load) | `boolean` | `false` |
| offset | Bottom-reach advance threshold in px (maps to the scroll-view's lower-threshold) | `number` | `100` |
| immediate-check | Checks once immediately after mount (triggers load directly when the first screen already reaches the bottom) | `boolean` | `true` |
| height | Scroll container height in px (0 = not set; left to the consumer's container constraints) | `number` | `0` |
| empty-text | Empty-state copy (not effective on this platform; kept only as a contract slot) | `string` | — |
| aria-label | Accessibility name | `string` | — |

## Events

| Event | Description | Callback |
| --- | --- | --- |
| load | Bottom reached (or the immediate post-mount check hits): after the consumer fetches the data, update loading/finished/error | — |
| update:error | Written back when the error state's retry entry is tapped (`{ value: false }`) | `{ value }` |

## Slots

| Slot | Description |
| --- | --- |
| default (default) | List item content |
| loading | Loading hint (defaults to `lh-spinner`) |
| finished | End-of-list hint (defaults to "No more data" from the locale pack) |
| error | Failure hint (defaults to "Load failed, tap to retry"; a tap re-triggers load) |

## Accessibility

The root node carries `aria-role="feed"`; when `aria-label` is not provided, share
core's `getListAria` generates a fallback announcement by state (loading / end of
list / failure retry).
