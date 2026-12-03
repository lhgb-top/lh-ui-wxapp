# Grid

A 24-column CSS Grid system: `lh-row` container + `lh-col` columns.

> On-platform difference: responsive breakpoints (xs–xl) are not exposed — mini-programs have no
> matchMedia (uniapp's MP is also fixed to the xs fallback); `gutter` column spacing is deferred
> (on uniapp it is delivered via provide/inject, which mini-programs do not have).

<div class="sim-frame">
  <div class="lh-row" style="row-gap: 8px;">
    <div class="lh-col"><div style="background:#e8edf5;color:#3a5a8c;border-radius:6px;padding:10px 8px;font-size:12px;text-align:center;margin-bottom:8px;">span 8</div></div>
    <div class="lh-col"><div style="background:#3a5a8c;color:#fff;border-radius:6px;padding:10px 8px;font-size:12px;text-align:center;margin-bottom:8px;">span 8</div></div>
    <div class="lh-col"><div style="background:#e8edf5;color:#3a5a8c;border-radius:6px;padding:10px 8px;font-size:12px;text-align:center;margin-bottom:8px;">span 8</div></div>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

```xml
<lh-row>
  <lh-col span="8"><view>span 8</view></lh-col>
  <lh-col span="8"><view>span 8</view></lh-col>
  <lh-col span="8"><view>span 8</view></lh-col>
</lh-row>
```

## Column offset and alignment

```xml
<lh-row>
  <lh-col span="8"><view>span 8</view></lh-col>
  <lh-col span="8" offset="8"><view>offset 8</view></lh-col>
</lh-row>

<lh-row justify="space-between" align="middle">
  <lh-col span="6"><view>…</view></lh-col>
  <lh-col span="6"><view>…</view></lh-col>
</lh-row>
```

## Row Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| justify | Main-axis arrangement (start / center / end / space-between / space-around) | string | `start` |
| align | Cross-axis alignment (top / middle / bottom) | string | `top` |
| wrap | Whether to wrap | boolean | `true` |

## Col Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| span | Number of columns occupied (24-column grid; 0 = takes no columns, positioning only) | number | `24` |
| offset | Number of offset columns on the left | number | `0` |
| push | Number of columns to shift right | number | `0` |
| pull | Number of columns to shift left | number | `0` |

## Slots

| Slot | Description |
| --- | --- |
| default | For row, the grid container content; for col, the column content (both components use the default slot) |
