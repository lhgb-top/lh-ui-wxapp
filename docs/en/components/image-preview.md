# ImagePreview

Image preview: full-screen viewing of an image list, with native zoom and swiping. The trigger is
wrapped by the default slot, and tapping it opens the preview; imperative control is also available
via `selectComponent` with `open(index)` / `close()`.

> **Platform difference (registered)**: this end is **degraded to a thin wrapper over the native
> `wx.previewImage` API** — the self-drawn form of the web trio (portal + gestures + custom swiper) is
> not delivered on this end; the native preview provides zoom / swiping / pinch capabilities for free.
> The component itself **does not render an overlay / swiper / gesture layer**; the root view is only the
> trigger wrapper (default slot). Index computation (loop wrap-around / boundary clamping), open/close
> decisions, index copy and accessibility labels all consume the share core/image-preview pure functions;
> `swipe-duration` / `close-on-press-overlay` / `show-close` / `min-zoom` / `max-zoom` are
> **placeholders for API-surface alignment** — `wx.previewImage` has no corresponding capability, so
> **they have no effect on this end**. `close()` has no native close API: it sets `model-value = -1` and
> fires the `close` event.

<div class="sim-frame">
  <div style="position:relative;width:280px;height:180px;background:#000;border-radius:8px;overflow:hidden;display:flex;align-items:center;justify-content:center;">
    <div style="width:180px;height:120px;background:linear-gradient(135deg,#2b4c7c 0%,#5b8c5a 60%,#c4a35a 100%);border-radius:4px;opacity:0.85;"></div>
    <div style="position:absolute;top:12px;left:50%;transform:translateX(-50%);padding:2px 12px;border-radius:4px;color:#fff;background:rgba(0,0,0,0.5);font-size:12px;line-height:1.5;">2 / 4</div>
    <div style="position:absolute;top:12px;right:12px;width:24px;height:24px;border-radius:50%;background:rgba(0,0,0,0.5);color:#fff;font-size:13px;display:flex;align-items:center;justify-content:center;">×</div>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview / the on-device wx.previewImage for the real effect (the figure above is a structural sketch only)</p>

## Basic usage

`images` is the list of image URLs, and `model-value` is the current index (`-1` = closed, controlled).
The default slot wraps the trigger; tapping it opens the preview at the current index:

```xml
<lh-image-preview
  images="{{ images }}"
  model-value="{{ currentIndex }}"
  bind:change="onChange"
  bind:close="onClose"
>
  <image src="{{ images[0] }}" mode="aspectFill" />
</lh-image-preview>
```

```ts
Page({
  data: { images: ['a.jpg', 'b.jpg'], currentIndex: -1 },
  onChange(event: { detail: { index: number } }) {
    this.setData({ currentIndex: event.detail.index })
  },
  onClose() {
    this.setData({ currentIndex: -1 })
  },
})
```

## Method invocation

Call `open(index)` / `close()` via `selectComponent`:

```xml
<lh-image-preview id="preview" images="{{ images }}" />
<button bindtap="onOpen">Open the 2nd image</button>
```

```ts
onOpen() {
  this.selectComponent('#preview')?.open(1) // index defaults to 0
}
```

The index of `open(index)` is normalized by share's `resolveImagePreviewIndex`: when `loop=true`
(default), out-of-range / negative indices wrap around modulo the total count; otherwise they are
clamped to the first / last image.

## Events

| Event | Description | Callback |
| --- | --- | --- |
| change | Fires after `open()` successfully opens the preview (the native preview switch does not call back; the controlled write-back is up to the consumer) | `{ index: number }` |
| close | Fired by `close()` (`wx.previewImage` has no native close callback) | `{}` |
| update:model-value | Fired when `open()` / `close()` writes back modelValue (aligned with dialog / drawer semantics) | `{ value: number }` |

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| images | List of image URLs (when empty, the `open()` guard does not open) | `string[]` | `[]` |
| model-value | Current index (controlled; `-1` = closed) | `number \| null` | `-1` |
| loop | Loop paging (applies to the index normalization of `open(index)`) | `boolean` | `true` |
| show-index | Show the index indicator (this end does not render a self-drawn indicator; it only produces the `indexText` view field) | `boolean` | `true` |
| swipe-duration | Swipe animation duration in ms (**placeholder for API-surface alignment, no effect**) | `number \| null` | `300` |
| close-on-press-overlay | Close on overlay tap (**placeholder for API-surface alignment, no effect**) | `boolean` | `true` |
| show-close | Show the close button (**placeholder for API-surface alignment, no effect**) | `boolean` | `true` |
| min-zoom | Pinch-zoom lower bound (**placeholder for API-surface alignment; the native preview manages zoom itself, no effect**) | `number \| null` | `1` |
| max-zoom | Pinch-zoom upper bound (**placeholder for API-surface alignment; the native preview manages zoom itself, no effect**) | `number \| null` | `3` |

## Methods

| Method | Description | Parameters |
| --- | --- | --- |
| open | Open the native preview (index defaults to 0, normalized by loop; an empty list is guarded with a warning and not opened) | `(index?: number)` |
| close | Close (no native close API: sets modelValue = -1 and fires the close event) | — |

## Accessibility

The root view carries `aria-role="button"` + `aria-label` (with a fallback of "Image preview, image i / N"
when no custom label is passed); the open state is produced by share's `getImagePreviewClassNames` as the
`lh-image-preview--visible` modifier (this end's template does not render an overlay; the class name
serves only as an open/close view field for consumers to identify the state).
