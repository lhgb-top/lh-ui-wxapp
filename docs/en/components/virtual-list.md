# VirtualList

Fixed-height virtual list: a `scroll-view` carries the scroll viewport + a phantom element holds
the full height + a translated window (share `computeRange` as the source of truth). `item-size`
is a declarative fixed height (dynamic-height mode is not adopted on this platform; see the
degradation).

<div class="sim-frame">
  <div class="lh-virtual-list" style="height: 144px; overflow: hidden;">
    <div class="lh-virtual-list__phantom" style="position: relative;">
      <div class="lh-virtual-list__window">
        <div class="lh-virtual-list__item" style="height: 36px; line-height: 36px;">Item 0</div>
        <div class="lh-virtual-list__item" style="height: 36px; line-height: 36px;">Item 1</div>
        <div class="lh-virtual-list__item" style="height: 36px; line-height: 36px;">Item 2</div>
        <div class="lh-virtual-list__item" style="height: 36px; line-height: 36px;">Item 3</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

```xml
<lh-virtual-list data="{{items}}" height="{{320}}" item-size="{{48}}"></lh-virtual-list>
```

```ts
Page({
  data: {
    items: Array.from({ length: 500 }, (_, i) => ({
      key: i,
      text: 'List item ' + (i + 1),
    })),
  },
})
```

The item text is taken from the `text` field of each data item (falling back to
`String(item)`).

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| data | Data source (item text taken from the text field, falling back to String(item)) | array | `[]` |
| height | Container height (a number is px) | number \| string | `300` |
| item-size | Item height in fixed-height mode | number | `40` |
| overscan | Number of overscan items | number | `2` |

## On-device degradation

- `itemSize` dynamic heights are not adopted: functions cannot be passed across properties, so
  only the declarative `item-size` fixed height is supported on this platform (MP has no
  ResizeObserver, same as the uniapp MP branch)
- A custom item template via the default slot is not adopted: MP has no scoped slots, so
  index / item data is not available inside an item, and the item text comes from the text
  field
