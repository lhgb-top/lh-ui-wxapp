# Highlight

Text keyword highlighting: splits `content` by `keywords` (accepted in both an array or a single-string
form) into hit segments and plain segments; hit segments are marked with `lh-highlight__mark` (family
token colors + semibold), and plain segments render as plain text. Serves search-result highlighting,
key-information annotation and similar scenarios.

> **Platform difference (registered)**: no platform specialization on this end — segmentation / hit
> counting / truncation / case normalization all reuse share core pure functions (`splitByKeywords`
> etc.); wxml cannot call functions, so the segment sequence (`segments`) is precomputed by the logic
> layer `createLhHighlightViewState` and passed directly to the template for rendering. Multiple
> keywords are matched in descending length order (longest first, so short words do not cut up longer
> ones).

<div class="sim-frame">
  <div style="max-width:320px;">
    <div class="lh-highlight" style="font-size:14px;line-height:1.5;color:#1d2129;">
      <span>lh-ui is a cross-platform</span><span class="lh-highlight__mark">component library</span><span> family, two bloodlines architecture</span>
    </div>
    <div class="lh-highlight lh-highlight--plain" style="margin-top:8px;font-size:14px;line-height:1.5;color:#1d2129;">
      <span>Stays plain text when no keyword hits (--plain)</span>
    </div>
    <div class="lh-highlight" style="margin-top:8px;font-size:14px;line-height:1.5;color:#1d2129;">
      <span>Search key</span><span class="lh-highlight__mark">word highlighting</span><span>…</span>
    </div>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

```xml
<lh-highlight content="{{longText}}" keywords="{{['lh-ui', 'component library']}}" />
<!-- The single-string form is equivalent -->
<lh-highlight content="{{longText}}" keywords="component library" />
```

## Case sensitivity

Case-insensitive by default (hit comparison is normalized to lowercase, while hit segments keep the
original casing); with `case-sensitive` enabled, matching is strict:

```xml
<lh-highlight content="{{longText}}" keywords="lh-ui" case-sensitive="{{true}}" />
```

## Custom hit style

`highlight-class` is appended after the hit segment's `lh-highlight__mark`, and `highlight-style`
serves as the hit segment's inline style:

```xml
<lh-highlight
  content="{{longText}}"
  keywords="{{['docs site']}}"
  highlight-class="custom-mark"
  highlight-style="background-color: rgba(184, 134, 11, 0.12);"
/>
```

## Content truncation

When `max-length` is exceeded the content is truncated and an ellipsis is appended (keywords still
participate in segmentation after truncation); omitting it or passing `null` means no truncation:

```xml
<lh-highlight content="{{longText}}" keywords="{{['component library']}}" max-length="{{12}}" />
```

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| content | Text content | `string` | `''` |
| keywords | Keywords (accepted as an array or a single string) | `string \| string[]` | `[]` |
| case-sensitive | Case-sensitive (lowercase-normalized hit by default) | `boolean` | `false` |
| highlight-class | Custom class name for the hit mark (appended after `lh-highlight__mark`) | `string` | `''` |
| highlight-style | Custom inline style for the hit mark | `string` | `''` |
| max-length | Maximum content length (truncated with an ellipsis when exceeded; `null` means no truncation) | `number \| null` | `null` |
| highlight-label | Accessibility label (falls back to a summary of the first 40 characters of the displayed content when omitted) | `string` | `''` |

## Accessibility

The root node carries `aria-role="text"` + `aria-label`: the custom label (`highlight-label`) takes
precedence, and the default is a summary of the first 40 characters of the displayed content (after
truncation). The component emits no events.
