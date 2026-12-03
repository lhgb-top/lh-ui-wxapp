# Icon

Mini-programs do not support `<svg>`, so icons use an **iconfont font** (base64-embedded,
self-contained with no font-file dependency).

<div class="sim-frame">
  <div style="display: flex; gap: 16px; align-items: center; flex-wrap: wrap;">
    <text class="lh-iconfont lh-iconfont--check" style="font-size: 24px; color: #00b42a;"></text>
    <text class="lh-iconfont lh-iconfont--warning" style="font-size: 24px; color: #C4A35A;"></text>
    <text class="lh-iconfont lh-iconfont--error" style="font-size: 24px; color: #B23A3A;"></text>
    <text class="lh-iconfont lh-iconfont--info" style="font-size: 24px; color: #7A7A7A;"></text>
    <text class="lh-iconfont lh-iconfont--star" style="font-size: 24px;"></text>
    <text class="lh-iconfont lh-iconfont--search" style="font-size: 24px;"></text>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

```xml
<lh-icon name="check" size="24" color="#3a7afe"></lh-icon>
```

> Before use, import the iconfont in `app.wxss` (WXSS `@import` does not resolve npm package names, so
> it must be imported relative to `miniprogram_npm`; see the
> [installation guide](/en/guide/installation)):
> `@import './miniprogram_npm/@lh-ui/wxapp/dist/icon/iconfont.wxss';`

## Size

When `size` is a number it renders as px (`fontSize`):

```xml
<lh-icon name="check" size="16"></lh-icon>
<lh-icon name="check" size="24"></lh-icon>
<lh-icon name="check" size="32"></lh-icon>
```

## Color

Colors go through the inline `style` (WXSS has no currentColor inheritance semantics, so color cannot be
passed via class):

```xml
<lh-icon name="check" size="24" color="#00b42a"></lh-icon>
```

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| name | Icon name (the `LH_ICON_SVGS_CONST` list from share) | string | — |
| size | Size (number in px) | number / string | Inherits the font size |
| color | Color (a CSS color value) | string | Inherits the color |

## Notes

The icon source lives in `@lh-ui/share`'s `src/core/icon/svgs.ts` and is compiled into a base64 ttf by
this repo's `build:iconfont`; to add new icons, modify share and re-run the build.
