# Search

Search box: a search-semantics shell over input (shape + search key + cancel). Debounced
triggering (multiple inputs within the window are merged into one `modelValue` write-back);
class names and clear-button visibility all consume the pure logic of
`@lh-ui/share/lib/core/search/logic`. The input is a native input
(`confirm-type="search"`, with `bindconfirm` mapped to the `search` event).

<div class="sim-frame">
  <div style="display: flex; align-items: center; gap: 4px; height: 32px; padding: 0 12px; border: 1px solid #D8D3CC; border-radius: 999px; background: #FAF6F0; font-size: 14px; color: #2C2C2C;">
    <span style="color: #8A8A8A;">⌕</span>
    <span style="flex: 1; color: #B0B0B0;">Enter keywords</span>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

> **Platform differences (registered)**: the search key is handled by the native input's
> `confirm-type="search"` + `bindconfirm` (on the three web ends it is the Enter key); the clear
> button is likewise hidden in the read-only / disabled states (derived consistently by the pure
> functions).

## Basic usage

```xml
<lh-search
  model-value="{{value}}"
  placeholder="Enter keywords"
  aria-label="Search products"
  bindinput="onInput"
  bindsearch="onSearch"
  bindclear="onClear"
/>
```

```ts
Page({
  data: { value: '', times: 0 },
  onInput(event: { detail?: { value?: string } }) {
    this.setData({ value: event.detail?.value ?? '' })
  },
  onSearch(event: { detail?: { value?: string } }) {
    this.setData({ times: this.data.times + 1 })
  },
})
```

## Square shape and cancel button

```xml
<lh-search model-value="{{value}}" shape="square" cancel-text="Cancel" bindcancel="onCancel" />
```

The cancel button is rendered only when `cancel-text` is a non-empty string (tapping it triggers
the `cancel` event).

## Disabled and read-only

```xml
<lh-search model-value="Fixed term" disabled="{{true}}" />
<lh-search model-value="Read-only term" readonly="{{true}}" />
```

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| model-value | Search term (controlled) | `string` | `''` |
| placeholder | Placeholder text | `string` | `''` |
| shape | Shape | `"round" \| "square"` | `'round'` |
| clearable | Show the clear button when there is a value | `boolean` | `true` |
| disabled | Disabled | `boolean` | `false` |
| readonly | Read-only (focusable but not editable) | `boolean` | `false` |
| max-length | Maximum input length (0 = no truncation) | `number` | `0` |
| cancel-text | Cancel button text (not passed / empty string = not rendered) | `string` | `''` |
| aria-label | Accessible name (falls back to placeholder / value when not passed) | `string` | `''` |

## Events

| Event | Description | Callback |
| --- | --- | --- |
| input | Search term change (written back after debounced merging; the v-model path) | `{ value }` |
| search | Search submitted (native input confirm-type=search) | `{ value }` |
| cancel | Cancel button tapped | — |
| clear | Clear button tapped (writes back an empty string after clearing) | — |
| focus | Focused | — |
| blur | Blurred (flushes the pending debounced value before losing focus) | — |

## Accessibility

The root node has `aria-role="searchbox"`; when `aria-label` is not passed it falls back in the
order `aria-label > placeholder > value`; the clear button carries its own `aria-label="Clear"`.
