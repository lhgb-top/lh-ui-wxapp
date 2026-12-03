# Text

Text typography: level (h1~h6 / p / caption), semantic colors, boolean modifiers, ellipsis and
copy, all through share core pure functions (`getTextClassNames` / `getEllipsisStyle` as the
source of truth).

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 6px;">
    <span class="lh-text lh-text--h1">水墨 · Level 1 heading</span>
    <span class="lh-text lh-text--h2">Level 2 heading</span>
    <span class="lh-text lh-text--h3">Level 3 heading</span>
    <span class="lh-text lh-text--p">Body text (p, default level)</span>
    <span class="lh-text lh-text--caption">Caption helper text</span>
    <span class="lh-text lh-text--secondary">Secondary text</span>
    <span class="lh-text lh-text--success">Success text</span>
    <span class="lh-text lh-text--strong">Bold</span>
    <span class="lh-text lh-text--mark">Highlighted mark</span>
    <span class="lh-text lh-text--code">Code style</span>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

```xml
<lh-text level="h2">Level 2 heading</lh-text>
<lh-text>Body text (default p level)</lh-text>
<lh-text level="caption">Caption helper text</lh-text>
```

## Semantic colors and boolean modifiers

```xml
<lh-text type="secondary">Secondary text</lh-text>
<lh-text type="success">Success text</lh-text>
<lh-text type="warning">Warning text</lh-text>
<lh-text type="danger">Danger text</lh-text>

<lh-text strong="{{true}}">Bold</lh-text>
<lh-text italic="{{true}}">Italic</lh-text>
<lh-text underline="{{true}}">Underlined</lh-text>
<lh-text mark="{{true}}">Highlighted mark</lh-text>
<lh-text code="{{true}}">Code style</lh-text>
<lh-text disabled="{{true}}">Disabled</lh-text>
```

## Text ellipsis

Pass `true` to `ellipsis` for single-line ellipsis, or a number for the maximum number of lines
(upper limit 10, clamped per the share `getEllipsisRows` convention):

```xml
<lh-text ellipsis="{{true}}">Single-line ellipsis: this text is long and ends with an ellipsis once it overflows the container width.</lh-text>
<lh-text ellipsis="{{2}}">Two-line ellipsis: this text is long and ends with an ellipsis after two lines.</lh-text>
```

## Copyable

When `copyable` is enabled, a copy button is rendered (the `bind:copy` callback receives the
text actually written):

```xml
<lh-text copyable="{{true}}" copy-text="Text content to copy" bind:copy="onCopy">
  Text with a copy button
</lh-text>
```

```ts
Page({
  onCopy(event: { detail?: { text?: string } }) {
    console.log('Copied:', event.detail?.text ?? '')
  },
})
```

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| level | Typography level `h1`~`h6` / `p` / `caption` | string | `p` |
| type | Semantic color `default` / `secondary` / `success` / `warning` / `danger` | string | `default` |
| strong | Bold | boolean | `false` |
| italic | Italic | boolean | `false` |
| underline | Underline | boolean | `false` |
| mark | Highlighted mark | boolean | `false` |
| code | Code style | boolean | `false` |
| ellipsis | Ellipsis: `true` for a single line, a number for the line count (upper limit 10) | boolean / number | `false` |
| copyable | Copyable | boolean | `false` |
| copy-label | Copy button text | string | `复制` |
| copy-text | Copy content (the copy source on this platform; see On-device degradation) | string | `''` |
| disabled | Disabled (the copy button is not rendered) | boolean | `false` |

## Events

| Event | Description | Callback |
| --- | --- | --- |
| bind:copy | Copy succeeded (emitted after the text is actually written to the clipboard) | `{ text }` |

## Slots

| Slot | Description |
| --- | --- |
| default | Text content |

## On-device degradation

- When `copy-text` is not passed, it falls back to an empty string with a warning: MP has no slot
  text detection capability, the default slot's text never reaches the logic layer, and
  `copy-text` is the only reliable source of copy content on this platform
- Expand / collapse interaction is not adopted (no slot content measurement capability)
- Ellipsis / underline modifiers are applied to the `.lh-text__content` text node via a
  build-time patch (MP views have no text decoration or ellipsis rendering capability); the
  multi-line ellipsis inline style is produced by share `getEllipsisStyle`
  (`-webkit-line-clamp`)
- aria attributes are not adopted (MP has no accessibility attribute channel)
