# PullRefresh

Pull-to-refresh: the gesture state machine pulling → loosing → loading → success;
the displacement math and the state machine both consume the pure logic of
`@lh-ui/share/lib/core/pull-refresh/logic`. The scroll carrier on this platform is
the component's own scroll-view (the `refresher-enabled` family of props; no
hand-rolled gestures).

<div class="sim-frame">
  <div style="max-height: 160px; overflow-y: auto; border: 1px solid #e5e6eb; border-radius: 8px; padding: 0 12px;">
    <div style="padding: 10px 0; border-bottom: 1px dashed #e5e6eb;">Item 1</div>
    <div style="padding: 10px 0; border-bottom: 1px dashed #e5e6eb;">Item 2</div>
    <div style="padding: 10px 0;">Item 3</div>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

> **Platform difference (registered)**: uniapp/wxapp map the scroll-view refresher
> events; the alipay platform has no refresher and degrades to the page-level
> `onPullDownRefresh` (the page-level usage is registered); the web trio uses touch
> gestures.

## Basic usage

```xml
<lh-pull-refresh
  model-value="{{refreshing}}"
  head-height="{{50}}"
  bindinput="onInput"
  bindrefresh="onRefresh"
>
  <view wx:for="{{items}}" wx:key="*this" class="item">Item {{item}}</view>
</lh-pull-refresh>
```

```ts
Page({
  data: { refreshing: false, items: [1, 2, 3], times: 0 },
  onInput(event: { detail?: { value?: boolean } }) {
    this.setData({ refreshing: event.detail?.value ?? false })
  },
  onRefresh() {
    setTimeout(() => {
      this.setData({ times: this.data.times + 1 })
      this.setData({
        items: [1, 2, 3].map((i) => i + this.data.times * 3),
        refreshing: false,
      })
    }, 800)
  },
})
```

## Custom head

The `head` named slot replaces the default text hints:

```xml
<lh-pull-refresh model-value="{{refreshing}}">
  <view slot="head"><text>Pull to refresh</text></view>
  <view>Content</view>
</lh-pull-refresh>
```

## Disabled

```xml
<lh-pull-refresh model-value="{{false}}" disabled="{{true}}" />
```

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| model-value | Refreshing (controlled) | `boolean` | `false` |
| head-height | Head height / trigger threshold in px (maps to refresher-threshold) | `number` | `50` |
| pulling-text | Pull hint (falls back to the locale pack's pullRefresh.pulling when not provided) | `string` | `''` |
| loosing-text | Release hint (falls back to the locale pack's pullRefresh.loosing when not provided) | `string` | `''` |
| loading-text | Refreshing hint (falls back to the locale pack's pullRefresh.loading when not provided) | `string` | `''` |
| success-text | Success hint (falls back to the locale pack's pullRefresh.success when not provided) | `string` | `''` |
| disabled | Disable pull-to-refresh (refresher-enabled=false) | `boolean` | `false` |
| aria-label | Accessibility name | `string` | `''` |

## Events

| Event | Description | Callback |
| --- | --- | --- |
| input | Refreshing state change (writes back true when triggered; the v-model path) | `{ value }` |
| refresh | Triggered at the top to refresh (the consumer sets model-value=false after fetching the data) | — |

## Slots

| Slot | Description |
| --- | --- |
| default | Page content |
| head | Custom head |

## Accessibility

The root node's `aria-busy` reflects the refreshing state; `aria-label` is empty
when not provided.
