# FloatingPanel

Bottom floating panel: snaps its height to anchor stops; the header handle (or the whole content area)
drags with the finger, and on release snaps to the nearest stop. Serves filter panels, detail
supplements, bottom actions and similar scenarios.

> **Platform difference (registered)**: the root node's `position: fixed` is provided by share styles
> `.lh-floating-panel` (bottom: 0, left/right: 0); the height is carried by an inline style (the snapped
> stop in px); while dragging, `--dragging` is added to disable the height transition for finger-following
> (the share styles transition is toggled by the JS-driven dragging state). The mini-program only has
> touch events (no pointer events); `touches[0].clientY` is converted into the panel height by share's
> `computeDragHeight`; wxml cannot call functions, so the stop heights / class names / accessibility
> labels are precomputed by the logic layer
> `createLhFloatingPanelViewState` and passed directly to the template. The viewport height is taken from
> `wx.getWindowInfo().windowHeight` (with `getSystemInfoSync` as fallback);
> controlled first: a `model-value` change recomputes the panel height.

<div class="sim-frame">
  <div style="position: relative; height: 220px; overflow: hidden; border: 1px solid #E5E0D8; border-radius: 4px; background: #F7F8FA;">
    <div style="position: absolute; left: 10px; top: 12px; font-size: 12px; color: #86909C;">Page content</div>
    <div style="position: absolute; left: 0; right: 0; bottom: 0; height: 96px; background: #FFFFFF; border-top: 1px solid #C9CDD4; border-radius: 4px 4px 0 0; box-shadow: 0 2px 10px rgba(0,0,0,0.08);">
      <div style="display: flex; align-items: center; justify-content: center; height: 28px;">
        <div style="width: 40px; height: 4px; border-radius: 2px; background: #E5E6EB;"></div>
      </div>
      <div style="padding: 0 16px; font-size: 13px; color: #4E5969;">
        <div>Stop 0 · height 60px (default anchors [60, '40%'])</div>
        <div style="margin-top: 4px; font-size: 12px; color: #86909C;">Drag up to raise · drag down to lower · release to snap to the nearest stop</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect (the figure above is a structural sketch only)</p>

## Basic usage

The default anchors are `[60, '40%']` (40% is converted to px against the viewport height); `model-value`
controls the currently snapped stop (controlled, default 0). Drag the header handle to follow your
finger; on release it snaps to the nearest stop and broadcasts `change` / `heightChange`:

```xml
<lh-floating-panel model-value="{{ index }}" bind:change="onChange" bind:heightChange="onHeightChange">
  <view>Content</view>
</lh-floating-panel>
```

## Custom anchors

`anchors` are numeric px or `'percentage'` strings (converted against the viewport height), deduplicated
and sorted ascending; an empty array falls back to the default `[60, '40%']`:

```xml
<lh-floating-panel anchors="{{ [100, 200, '60%'] }}" />
```

## Slots

`default` carries the panel content; `header` overrides the default handle (when omitted,
`lh-floating-panel__handle` is rendered):

```xml
<lh-floating-panel>
  <view slot="header">Drag here</view>
  <view>Content</view>
</lh-floating-panel>
```

## Header-only dragging

When `content-draggable=false`, the content area is a pure scroll container and dragging is limited to
the header handle:

```xml
<lh-floating-panel content-draggable="{{ false }}" />
```

## Safe area and disabled

`safe-area-inset-bottom` (default true) adds the `--safe-area` bottom spacing; `disabled` disables
dragging (the panel is fixed at the current stop):

```xml
<lh-floating-panel safe-area-inset-bottom="{{ false }}" disabled />
```

## Events

| Event | Description | Callback |
| --- | --- | --- |
| `update:model-value` | Writes back the controlled stop after a release snap | `{ value: index }` |
| `change` | Snapped stop change (produced on release) | `{ index }` |
| `heightChange` | Panel height change (produced on release) | `{ height }` |

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| anchors | Snap height array (numeric px or 'percentage'; empty falls back to the default `[60, '40%']`) | `Array<number \| string>` | `[]` |
| model-value | Index of the currently snapped stop (controlled; clamped when out of range) | `number \| null` | `0` |
| content-draggable | Content area is draggable (header only when false) | `boolean` | `true` |
| safe-area-inset-bottom | Bottom safe-area spacing | `boolean` | `true` |
| disabled | Disable dragging | `boolean` | `false` |

## Accessibility

The root node carries `aria-role="region"` + `aria-label` (with a fallback of "Floating panel, stop i / N").
