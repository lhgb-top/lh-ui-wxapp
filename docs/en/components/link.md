# Link

Text link: the semantic colors and underline forms consume share core pure functions
(`getLinkClassNames` as the source of truth). There is no `href` navigation semantics
on this platform; taps uniformly go through `bind:click` to the business layer.

<div class="sim-frame">
  <div style="display: flex; flex-wrap: wrap; gap: 16px; align-items: center;">
    <span class="lh-link lh-link--default"><span class="lh-link__text" style="font-size: 14px;">Default link</span></span>
    <span class="lh-link lh-link--primary"><span class="lh-link__text" style="font-size: 14px;">Primary</span></span>
    <span class="lh-link lh-link--success"><span class="lh-link__text" style="font-size: 14px;">Success</span></span>
    <span class="lh-link lh-link--warning"><span class="lh-link__text" style="font-size: 14px;">Warning</span></span>
    <span class="lh-link lh-link--danger"><span class="lh-link__text" style="font-size: 14px;">Danger</span></span>
    <span class="lh-link lh-link--info"><span class="lh-link__text" style="font-size: 14px;">Info</span></span>
    <span class="lh-link lh-link--primary lh-link--underline-always"><span class="lh-link__text" style="font-size: 14px;">Always underlined</span></span>
    <span class="lh-link lh-link--disabled"><span class="lh-link__text" style="font-size: 14px;">Disabled</span></span>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

```xml
<lh-link bind:click="onClick">View details</lh-link>
```

```ts
Page({
  onClick() {
    wx.showToast({ title: 'Link tapped (handled by the business layer)', icon: 'none' })
  },
})
```

## Semantic types

```xml
<lh-link type="primary" bind:click="onClick">Primary</lh-link>
<lh-link type="success" bind:click="onClick">Success</lh-link>
<lh-link type="warning" bind:click="onClick">Warning</lh-link>
<lh-link type="danger" bind:click="onClick">Danger</lh-link>
<lh-link type="info" bind:click="onClick">Info</lh-link>
```

## Underline form

```xml
<lh-link type="primary" underline="always">Always underlined</lh-link>
<lh-link type="primary" underline="none">No underline</lh-link>
<lh-link type="primary" underline="hover">Default (no hover on this platform)</lh-link>
```

## Disabled

```xml
<lh-link type="primary" disabled="{{true}}" bind:click="onClick">Disabled link</lh-link>
```

The disabled state does not trigger `bind:click`.

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| type | Semantic type `default` / `primary` / `success` / `warning` / `danger` / `info` | string | `default` |
| underline | Underline form `always` / `hover` / `none` | string | `hover` |
| disabled | Disabled | boolean | `false` |

## Events

| Event | Description | Callback |
| --- | --- | --- |
| bind:click | Tap (not triggered in the disabled state) | — |

## Slots

| Slot | Description |
| --- | --- |
| default | Link text |
| prefix | Leading icon slot |
| suffix | Trailing icon slot |

## On-device degradation

- `href` / `target` are not wired in: MP has no `<a>`-tag navigation semantics; taps
  uniformly go through the `bind:click` event to the business layer (the same policy
  as the uniapp MP side)
- The hover underline form does not take effect on this platform (no hover semantics):
  the default hover form renders without an underline, and the `always` / `none`
  modifier classes reach the `.lh-link__text` text node via a build-time patch
  (a view has no text-decoration rendering capability)
- aria attributes are not wired in (no accessibility attribute channel in MP)
