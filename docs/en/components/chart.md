# Chart

Lightweight chart component: line / area / bar / pie / donut in one, hand-rendered on canvas 2d with zero third-party chart library dependencies. Scale calculation, geometry and hit testing run on the framework-agnostic pure-function foundation of share (`core/chart`); the same geometry output can be rendered directly as SVG on the web side in the future.

<div class="sim-frame">
  <div style="display: flex; align-items: flex-end; gap: 10px; height: 120px; padding: 12px 4px 0;">
    <div style="flex: 1; height: 45%; background-color: var(--lh-primary-color); border-radius: 2px 2px 0 0;"></div>
    <div style="flex: 1; height: 80%; background-color: var(--lh-primary-color); border-radius: 2px 2px 0 0;"></div>
    <div style="flex: 1; height: 62%; background-color: var(--lh-primary-color); border-radius: 2px 2px 0 0;"></div>
    <div style="flex: 1; height: 95%; background-color: var(--lh-primary-color); border-radius: 2px 2px 0 0;"></div>
    <div style="flex: 1; height: 70%; background-color: var(--lh-primary-color); border-radius: 2px 2px 0 0;"></div>
    <div style="flex: 1; height: 88%; background-color: var(--lh-primary-color); border-radius: 2px 2px 0 0;"></div>
    <div style="flex: 1; height: 55%; background-color: var(--lh-primary-color); border-radius: 2px 2px 0 0;"></div>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect (the figure above is a structural sketch only)</p>

## Basic usage

`type` switches the chart type; `data` uses the `{ labels, series }` structure (uCharts-compatible shape):

```xml
<!-- Line -->
<lh-chart
  type="line"
  data="{{ chartData }}"
  bind:select="onSelect"
></lh-chart>

<!-- Bar (stacked) -->
<lh-chart type="bar" data="{{ chartData }}"></lh-chart>
<lh-chart type="bar" data="{{ chartData }}" stack></lh-chart>

<!-- Area -->
<lh-chart type="area" data="{{ chartData }}"></lh-chart>

<!-- Pie -->
<lh-chart type="pie" data="{{ pieData }}"></lh-chart>

<!-- Donut (or pie + inner-radius) -->
<lh-chart type="donut" data="{{ pieData }}"></lh-chart>
```

```js
Page({
  data: {
    chartData: {
      labels: ['Mon', 'Tue', 'Wed', 'Thu'],
      series: [
        { name: 'Visits', data: [120, 200, 150, 80] },
        { name: 'Orders', data: [60, 90, 70, 40] },
      ],
    },
    pieData: {
      labels: ['青花瓷', '松花绿', '藤黄', '朱砂'],
      series: [{ name: 'Craft share', data: [35, 25, 20, 20] }],
    },
  },
  onSelect(event) {
    // { label, seriesName, value, x, y }
    console.log(event.detail)
  },
})
```

## Line smoothing

`smooth` applies a monotone cubic Bézier (Fritsch–Carlson; monotone data does not overshoot):

```xml
<lh-chart type="line" data="{{ chartData }}" smooth></lh-chart>
```

## Stacking

`stack` stacks bars / areas by category (negative values count as 0 in the stack; use the grouped form to compare positive against negative):

```xml
<lh-chart type="bar" data="{{ chartData }}" stack></lh-chart>
<lh-chart type="area" data="{{ chartData }}" stack></lh-chart>
```

## Donut

`type="donut"` (inner radius defaults to 0.6), or `type="pie"` with `inner-radius` (a 0-1 ratio):

```xml
<lh-chart type="donut" data="{{ pieData }}"></lh-chart>
<lh-chart type="pie" data="{{ pieData }}" inner-radius="0.6"></lh-chart>
```

## Interaction

- **Touch tooltip**: touching / dragging the chart hits data points and pops up a WXSS overlay tooltip; bars show a single series value, lines show all series per category (crosshair style), and pie charts show the sector value and share. A `select` event (`detail: { label, seriesName, value, x, y }`) fires when the finger lifts.
- **Legend**: tapping a legend item toggles the visibility of a series (bar / line) or a sector (pie) and redraws automatically.
- **Enter animation**: `animated` controls bar growth / line drawing / sector sweep (canvas requestAnimationFrame, 450ms).

```xml
<lh-chart type="line" data="{{ chartData }}" animated="{{ false }}"></lh-chart>
```

## Empty state

When there are no series or all data is empty, placeholder copy is rendered (`empty-text` defaults to `暂无数据`):

```xml
<lh-chart type="line" data="{{ emptyData }}" empty-text="No statistics yet"></lh-chart>
```

```js
emptyData: { labels: [], series: [] }
```

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| type | Chart type (`bar` / `line` / `area` / `pie` / `donut`) | string | `line` |
| data | Data (`{ labels?: string[], series: { name, data: number[], color? }[] }`) | object | `{ series: [] }` |
| height | Canvas height in px (width follows the container) | number | `320` |
| animated | Enter animation | boolean | `true` |
| show-legend | Show the legend (tap to toggle visibility) | boolean | `true` |
| show-tooltip | Touch tooltip layer | boolean | `true` |
| smooth | line smoothing | boolean | `false` |
| stack | bar / area stacked form | boolean | `false` |
| inner-radius | pie inner radius ratio (0 solid / 0.6 donut; donut defaults to 0.6, and the lower of the two wins) | number | `0` |
| empty-text | Empty-state copy | string | — |

## Events

| Event | Description | Callback |
| --- | --- | --- |
| select | Fired when the finger lifts after a touch hits a data point | `{ label, seriesName, value, x, y }` |

::: tip On-device degradation
- MP templates do not support SVG: the share chart style source targets the web SVG form, and this platform consumes the same geometry output via `<canvas type="2d">` + Path2D (cross-platform isomorphism).
- canvas cannot read CSS variables directly: theme colors (light / dark / presets) are resolved to concrete colors through the computedStyle of a hidden probe view, falling back to the same-source palette when resolution fails.
- The `--lh-chart-bar-radius` bar corner token does not participate in canvas drawing in v1 (bars are square-cornered).
- canvas 2d support under the Skyline rendering engine needs on-device regression; WebView mode is recommended.
:::
