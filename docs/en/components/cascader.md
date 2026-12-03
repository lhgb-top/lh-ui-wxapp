# Cascader

Cascading selection: each column is a `scroll-view` (the MP view has no reliable overflow scrolling), and the expanded path is driven by the internal `expandedValues`; with `filterable`, the popover shows a search-result list. Path text / search / path restoration all go through share core pure functions.

<div class="sim-frame">
  <div class="lh-cascader">
    <div class="lh-cascader__input">
      <span class="lh-cascader__input-inner">China / Guangdong / Shenzhen</span>
      <span class="lh-cascader__arrow">▾</span>
    </div>
  </div>
  <div style="height: 8px;"></div>
  <div class="lh-cascader__input" style="max-width: 260px;">
    <div style="display: flex; flex-wrap: wrap; gap: 4px;">
      <span class="lh-cascader__tag">China / Guangdong</span>
      <span class="lh-cascader__tag">China / Zhejiang</span>
      <span class="lh-cascader__tag-more">+2</span>
    </div>
    <span class="lh-cascader__arrow">▾</span>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

```xml
<lh-cascader model-value="{{value}}" options="{{options}}" bind:change="onChange"></lh-cascader>
```

```ts
Page({
  data: {
    value: [] as Array<string | number>,
    options: [
      {
        value: 'zhejiang', label: 'Zhejiang',
        children: [{ value: 'hangzhou', label: 'Hangzhou', children: [{ value: 'xihu', label: 'West Lake' }] }],
      },
    ],
  },
  onChange(event: { detail?: { value?: Array<string | number> } }) {
    this.setData({ value: event.detail?.value ?? [] })
  },
})
```

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| model-value | Bound value (a path array when emit-path is on) | array | `[]` |
| options | Cascading data | array | `[]` |
| size | Size | string | `''` |
| disabled | Disabled | boolean | `false` |
| clearable | Clearable | boolean | `true` |
| placeholder | Placeholder | string | `''` |
| readonly | Read-only | boolean | `false` |
| show-all-levels | Show the full path | boolean | `true` |
| check-strictly | Select any level (leaves not enforced) | boolean | `false` |
| emit-path | Return the full path (false returns only the last level) | boolean | `true` |
| separator | Path separator | string | `/` |
| multiple | Multi-select (panel leaf-item taps toggle the check and do not close the panel; the value emits an array of last levels; the trigger shows tags) | boolean | `false` |
| cascading | Expand on hover (degraded to expand on tap on this platform) | boolean | `true` |
| collapse-tags | Collapse extra tags (simplified to show all on this platform) | boolean | `false` |
| filterable | Filterable | boolean | `false` |
| item-config | Custom field mapping | object | — |
| placement | Popover placement | string | `bottom` |

## On-device degradation

- `cascading` expand-on-hover is H5 only; on this platform it always expands on tap
- The multi-select interaction mirrors uniapp: panel leaf-item taps toggle the check (the panel does not close); the trigger shows tags (remove with the tag ✕); when `collapse-tags` is on they collapse into 1 tag + a `+N` counter; the panel item checked state is carried by the `--active` modifier class (uniapp uses a checkbox; this platform expresses it with a style class)
