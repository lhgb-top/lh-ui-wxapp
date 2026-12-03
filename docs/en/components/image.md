# Image

Image container: crop mode, lazy loading, failure placeholder and native preview.

> On-platform difference: preview goes through the native `wx.previewImage` API (the plus end's
> self-drawn zoomable Viewer relies on teleport + document, which are unavailable in a mini-program, so
> it is not delivered); cropping goes through `<image mode>`.

<div class="sim-frame">
  <div style="display: flex; gap: 12px;">
    <div class="lh-image" style="width: 120px; height: 90px; border-radius: 8px; background: #f0f0f0;">
      <div class="lh-image__inner" style="width: 100%; height: 100%; background: linear-gradient(135deg, #9db8d9, #3a5a8c);"></div>
    </div>
    <div class="lh-image" style="width: 120px; height: 90px; border-radius: 8px; background: #f0f0f0;">
      <div class="lh-image__error" style="display:flex;align-items:center;justify-content:center;height:100%;font-size:12px;color:#8A8A8A;">alt placeholder</div>
    </div>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

```xml
<lh-image
  class="demo-img"
  src="https://…/ink-1.jpg"
  alt="Landscape"
  fit="cover"
></lh-image>
```

```css
/* demo-img: the component size is given by the consumer */
.demo-img { width: 120px; height: 90px; border-radius: 8px; }
```

## Tap preview and lazy loading

```xml
<lh-image
  src="https://…/ink-1.jpg"
  alt="Landscape"
  preview
  preview-src-list="{{['https://…/ink-1.jpg', 'https://…/ink-2.jpg']}}"
></lh-image>

<lh-image src="https://…/ink-2.jpg" alt="Landscape" lazy></lh-image>
```

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| src | Image URL | string | — |
| alt | Alternative text (accessible name + failure placeholder copy) | string | — |
| fit | Crop mode (contain / cover / fill / none / scale-down) | string | `cover` |
| preview | Whether tap preview is enabled (wx.previewImage) | boolean | `false` |
| preview-src-list | Preview image list (falls back to [src] when omitted) | string[] | `[]` |
| lazy | Lazy loading (native `<image>` lazy-load) | boolean | `false` |

## Events

| Event | Description | Callback |
| --- | --- | --- |
| bind:error | Image loading failure (the component has switched to the alt placeholder) | — |
| bind:click | Image tap | — |
