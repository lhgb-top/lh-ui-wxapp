# Timeline

Vertically displays time-flow information: each node consists of a dot, a timestamp, and content.

<div class="sim-frame">
  <div style="padding-top: 12px;" class="lh-timeline">
    <div class="lh-timeline__item">
      <div class="lh-timeline__dot-wrap"><div class="lh-timeline__dot"></div></div>
      <div class="lh-timeline__body">
        <div class="lh-timeline__timestamp">2026-11-01</div>
        <div class="lh-timeline__content">Version 0.1.0 released</div>
      </div>
    </div>
    <div class="lh-timeline__item">
      <div class="lh-timeline__dot-wrap"><div class="lh-timeline__dot"></div></div>
      <div class="lh-timeline__body">
        <div class="lh-timeline__timestamp">2026-11-05</div>
        <div class="lh-timeline__content">M-w6 data display batch delivered</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

```xml
<lh-timeline>
  <lh-timeline-item timestamp="2026-11-01">Version 0.1.0 released</lh-timeline-item>
  <lh-timeline-item timestamp="2026-11-05">M-w6 data display batch delivered</lh-timeline-item>
</lh-timeline>
```

## Semantic types and hollow nodes

```xml
<lh-timeline>
  <lh-timeline-item type="primary" timestamp="10:00">Main flow started</lh-timeline-item>
  <lh-timeline-item type="success" timestamp="10:32">Validation passed</lh-timeline-item>
  <lh-timeline-item type="warning" timestamp="11:05">Rate-limit warning</lh-timeline-item>
  <lh-timeline-item type="danger" hollow timestamp="11:40">Rollback complete</lh-timeline-item>
</lh-timeline>
```

## Alternate mode

```xml
<lh-timeline mode="alternate">
  <lh-timeline-item timestamp="Left">Item 1 on the left</lh-timeline-item>
  <lh-timeline-item timestamp="Right">Item 2 on the right</lh-timeline-item>
</lh-timeline>
```

The alternate side is computed automatically by the container via relations (odd indexes go
right), and the last item drops its axis line.

## Timeline.props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| mode | Layout mode (`left` / `alternate`) | string | `left` |

## Timeline-item.props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| timestamp | Timestamp text | string | — |
| type | Node semantic type (`primary` / `success` / `warning` / `danger`) | string | — |
| hollow | Hollow node | boolean | `false` |

## Timeline-item.slots

| Slot | Description |
| --- | --- |
| default | Node content |
| dot | Custom dot content |
