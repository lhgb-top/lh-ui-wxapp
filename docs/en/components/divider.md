# Divider

A divider that separates content; supports horizontal / vertical and with-text forms.

<div class="sim-frame">
  <div class="lh-divider lh-divider--horizontal"></div>
  <div class="lh-divider lh-divider--horizontal lh-divider--dashed"></div>
  <div class="lh-divider lh-divider--horizontal lh-divider--with-text lh-divider--label-left">
    <div class="lh-divider__label">Section one</div>
  </div>
  <div class="lh-divider lh-divider--horizontal lh-divider--with-text lh-divider--label-center">
    <div class="lh-divider__label">Section two</div>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

```xml
<lh-divider></lh-divider>
<lh-divider dashed></lh-divider>
<lh-divider direction="vertical"></lh-divider>
```

## With text

> Platform difference: the vue3 / uniapp platforms host the copy in the default slot; MP cannot detect whether a slot has content, so the on-platform equivalent is the `text` prop, and slot content is appended after the copy.

```xml
<lh-divider text="Section one"></lh-divider>
<lh-divider text="Left-aligned" label-position="left"></lh-divider>
<lh-divider text="Dotted" label-position="right" border-style="dotted"></lh-divider>
```

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| direction | Direction (horizontal / vertical) | string | `horizontal` |
| dashed | Dashed | boolean | `false` |
| text | Copy (on-platform equivalent form; see the difference note above) | string | — |
| label-position | Copy alignment (left / center / right) | string | `center` |
| border-style | Border style (dashed / dotted), takes precedence over dashed | string | — |

## Slots

| Slot | Description |
| --- | --- |
| default | Content appended after the text copy (MP cannot detect slot content; use the text prop for the main copy) |
