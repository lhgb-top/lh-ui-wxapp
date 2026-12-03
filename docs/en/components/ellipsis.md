# Ellipsis

Text ellipsis: multi-line CSS `line-clamp` first (row count driven by the `--lh-ellipsis-rows` CSS variable);
`position="middle"` uses JS truncation (`truncateMiddle`, consistent across platforms). Serves
expand/collapse, middle truncation and custom action scenarios (single-line plain ellipsis still uses the
Text component's ellipsis).

> **Platform difference (registered)**: no platform specialization on this end — the end position uses the
> WXSS-supported `-webkit-line-clamp`, and the middle position uses the share core's `truncateMiddle` JS
> truncation; all truncation and state computation reuses share core pure functions.

<div class="sim-frame">
  <div style="max-width:280px;">
    <div style="display:-webkit-box;overflow:hidden;-webkit-box-orient:vertical;-webkit-line-clamp:1;word-break:break-all;font-size:14px;line-height:1.5;color:#1d2129;">lh-ui is a cross-platform component library family, two bloodlines architecture, eight repos shipped</div>
    <div style="margin-top:8px;display:-webkit-box;overflow:hidden;-webkit-box-orient:vertical;-webkit-line-clamp:2;word-break:break-all;font-size:14px;line-height:1.5;color:#1d2129;">lh-ui is a cross-platform component library family, two bloodlines architecture, eight repos shipped</div>
    <div style="margin-top:8px;font-size:14px;color:#1d2129;">lh-ui is a … ten docs sites ready</div>
    <div style="margin-top:8px;font-size:14px;color:#1d2129;">lh-ui is a cross-platform component library family…<span style="color:#2b4c7c;font-size:12px;">Expand</span></div>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

```xml
<lh-ellipsis content="{{longText}}" />
<lh-ellipsis content="{{longText}}" rows="{{2}}" />
<lh-ellipsis content="{{longText}}" position="middle" />
```

## Controlled expansion

Passing the `expanded` prop makes it controlled; the `change` event fires on every action click,
so the consumer can write `expanded` back accordingly:

```xml
<lh-ellipsis
  content="{{longText}}"
  rows="{{2}}"
  expandable="{{true}}"
  bind:change="onEllipsisChange"
/>
```

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| content | Text content | `string` | `''` |
| rows | Visible lines when collapsed (>= 1; invalid values normalized to 1) | `number` | `1` |
| expandable | Render the expand / collapse action | `boolean` | `false` |
| expanded | Expanded state (controlled; self-managed internally when omitted) | `boolean` | — |
| action-text | Action copy (falls back to i18n ellipsis.expand / collapse when omitted) | `string` | `''` |
| position | Truncation position: end uses CSS line-clamp; middle uses single-line JS truncation | `'end' \| 'middle'` | `'end'` |
| ellipsis-label | Accessibility label (falls back to a summary of the first 40 characters of the content when omitted) | `string` | `''` |

## Events

| Event | Description | Callback |
| --- | --- | --- |
| change | Expanded state change (on every action click) | `{ expanded: boolean }` |
| clickaction | Action click (fires together with change) | `{}` |

## Accessibility

The action is a standalone `text` node (`aria-role="button"`), and `aria-expanded` stays in sync with the
expanded state; the root node carries `aria-role="text"` + `aria-label`, which defaults to a summary of the
first 40 characters of the content.
