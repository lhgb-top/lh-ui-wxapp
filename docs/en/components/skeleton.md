# Skeleton

Displays placeholder shapes before data is ready (text rows / avatar / custom blocks), and
switches to the real content once ready.

<div class="sim-frame">
  <div style="display: flex; gap: 16px; padding-top: 12px;" class="lh-skeleton">
    <div class="lh-skeleton-item lh-skeleton-item--circle lh-skeleton__avatar"></div>
    <div class="lh-skeleton__content" style="flex: 1;">
      <div class="lh-skeleton-item lh-skeleton-item--text" style="width: 100%;"></div>
      <div class="lh-skeleton-item lh-skeleton-item--text" style="width: 100%;"></div>
      <div class="lh-skeleton-item lh-skeleton-item--text" style="width: 60%;"></div>
    </div>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

```xml
<lh-skeleton loading="{{loading}}" rows="3"></lh-skeleton>
```

When `loading` is `false`, the default slot (the real content) is rendered:

```xml
<lh-skeleton loading="{{loading}}" rows="3">
  <view>Real content</view>
</lh-skeleton>
```

## Avatar placeholder and animation

```xml
<lh-skeleton loading="{{loading}}" rows="4" avatar></lh-skeleton>
<lh-skeleton loading="{{loading}}" rows="2" animated="{{false}}"></lh-skeleton>
```

## Standalone placeholder blocks

`lh-skeleton-item` can be used standalone and composed as needed (set the width / height
inline yourself):

```xml
<lh-skeleton-item variant="rect" style="width: 120px; height: 64px;"></lh-skeleton-item>
<lh-skeleton-item variant="circle" style="width: 48px; height: 48px;"></lh-skeleton-item>
<lh-skeleton-item variant="text" style="width: 160px;"></lh-skeleton-item>
```

## Skeleton.props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| loading | Whether to show the skeleton (false renders the default slot) | boolean | `true` |
| rows | Number of text rows (the last row is automatically shortened to 60%) | number | `3` |
| avatar | Show the avatar placeholder | boolean | `false` |
| animated | Enable the shimmer animation | boolean | `true` |

## Skeleton-item.props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| variant | Placeholder block shape (`text` / `rect` / `circle`) | string | `text` |
| animated | Enable the shimmer animation | boolean | `true` |
