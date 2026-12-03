# Autocomplete

A suggestion input box that filters as you type: filtering goes through the share core pure functions (`filterSuggestions` as source of truth); the suggestion panel is carried by `lh-root-portal` + two-frame measurement + an in-page transparent overlay.

<div class="sim-frame">
  <div class="lh-autocomplete">
    <input class="lh-autocomplete__inner" value="水墨" placeholder="Type a keyword">
  </div>
  <div style="height: 8px;"></div>
  <div class="lh-autocomplete__dropdown" style="position: static; visibility: visible; max-width: 240px;">
    <div class="lh-autocomplete__option lh-autocomplete__option--selected">水墨风格</div>
    <div class="lh-autocomplete__option">水墨丹青</div>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

```xml
<lh-autocomplete
  model-value="{{value}}"
  options="{{options}}"
  placeholder="Type a keyword"
  bind:change="onChange"
  bind:select="onSelect"
></lh-autocomplete>
```

```ts
Page({
  data: {
    value: '',
    options: [
      { label: '水墨风格', value: 'ink' },
      { label: 'Blue-green landscape', value: 'landscape' },
    ],
  },
  onChange(event: { detail?: { value?: string } }) {
    this.setData({ value: event.detail?.value ?? '' })
  },
  onSelect(event: { detail?: { value?: string | number } }) {
    console.log('Selected submit value:', event.detail?.value)
  },
})
```

Share contract: `label` is the display and input-refill text, `value` is the submit value — after selection the input refills with the label, `model-value` / `change` submit the value, and `select` carries both.

## Filtering behavior

When `case-sensitive` is off, matching is case-insensitive; when `trim` is on, leading and trailing whitespace is stripped from the query before filtering (share `filterSuggestions` as source of truth). An empty query returns all options.

## Expand on focus

With `open-on-focus` enabled (default), the suggestion panel expands on focus; when disabled, it only expands while typing.

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| model-value | Current value (the query string while typing; the selected option's value after selection) | string | `''` |
| options | Options (label for display and refill, value to submit; can be disabled) | array | `[]` |
| case-sensitive | Case-sensitive filtering | boolean | `false` |
| trim | Trim the query string before filtering | boolean | `true` |
| placeholder | Placeholder | string | `''` |
| disabled | Disabled | boolean | `false` |
| open-on-focus | Expand the suggestion panel on focus | boolean | `true` |
| placement | Dropdown placement | string | `bottom` |

## Events

| Event | Description | Callback |
| --- | --- | --- |
| update:model-value | Value change (fires on every keystroke; selection submits the value) | `{ value }` |
| change | Value change | `{ value }` |
| select | Select a suggestion | `{ value, option }` |
| visible-change | Panel visibility change | `{ visible }` |

## On-device degradation

- Keyboard navigation (up/down highlight / Esc / Enter to select) is not supported: MP input has no key events; tapping an option selects it
- Highlight following the gesture is not supported; aria attributes are not supported (no accessibility attribute channel on MP)
- The `fetch-suggestions` function-type prop is not supported: filtering always goes through the static options list + share `filterSuggestions`
- The in-page transparent overlay `__mask` and the suggestion list scroll container `__options` are build-time patches (uniapp writes them as inline SFC styles; see the AGENTS.md redline 2 registration)
