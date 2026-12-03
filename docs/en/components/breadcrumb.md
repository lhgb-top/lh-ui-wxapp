# Breadcrumb

Displays the path of the current page and lets you quickly return to any previous level.

<div class="sim-frame">
  <div style="padding-top: 12px;" class="lh-breadcrumb">
    <div class="lh-breadcrumb__list">
      <div class="lh-breadcrumb__item lh-breadcrumb__item--link"><span class="lh-breadcrumb__link">Home</span><span class="lh-breadcrumb__separator">/</span></div>
      <div class="lh-breadcrumb__item lh-breadcrumb__item--link"><span class="lh-breadcrumb__link">Components</span><span class="lh-breadcrumb__separator">/</span></div>
      <div class="lh-breadcrumb__item lh-breadcrumb__item--last"><span class="lh-breadcrumb__text">Breadcrumb</span></div>
    </div>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

```xml
<lh-breadcrumb separator="/">
  <lh-breadcrumb-item to="/pages/index/index">Home</lh-breadcrumb-item>
  <lh-breadcrumb-item to="/pages/tabs/tabs">Components</lh-breadcrumb-item>
  <lh-breadcrumb-item>Breadcrumb</lh-breadcrumb-item>
</lh-breadcrumb>
```

When `to` is non-empty and the item is not the last one, it renders as a clickable link; tapping it goes through `wx.navigateTo`.

## Collapse

`max-items` controls the maximum number of visible items (beyond that, middle items are collapsed and an ellipsis button is shown; tap to expand):

```xml
<lh-breadcrumb max-items="4">
  <lh-breadcrumb-item>Level one</lh-breadcrumb-item>
  ...
  <lh-breadcrumb-item>Level six (current)</lh-breadcrumb-item>
</lh-breadcrumb>
```

## Breadcrumb.props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| separator | Separator | string | `/` |
| max-items | Maximum number of visible items (`< 2` does not collapse) | number | `0` |

## Breadcrumb-item.props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| to | Page path to navigate to (must start with `/`; rendered as a link when not the last item) | string | — |

## Breadcrumb-item.slots

| Slot | Description |
| --- | --- |
| default | Item content |
