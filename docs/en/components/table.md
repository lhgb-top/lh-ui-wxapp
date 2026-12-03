# Table

MP form (aligned with the uniapp MP branch): an outer `scroll-view` (scroll-x) scrolls the whole
table horizontally → an inner fixed-width view → header + body `scroll-view` (scroll-y). Multi-level
headers and virtual scrolling all run through share core pure functions.

<div class="sim-frame">
  <div class="lh-table lh-table--border">
    <div class="lh-table__header">
      <div class="lh-table__header-row">
        <span class="lh-table__cell" style="flex: 1;">Name</span>
        <span class="lh-table__cell" style="flex: 1;">City</span>
        <span class="lh-table__cell lh-table__cell--center" style="flex: 1;">Age</span>
      </div>
    </div>
    <div class="lh-table__body">
      <div class="lh-table__row">
        <span class="lh-table__cell" style="flex: 1;">Zhang San</span>
        <span class="lh-table__cell" style="flex: 1;">Beijing</span>
        <span class="lh-table__cell lh-table__cell--center" style="flex: 1;">28</span>
      </div>
      <div class="lh-table__row lh-table__row--even">
        <span class="lh-table__cell" style="flex: 1;">Li Si</span>
        <span class="lh-table__cell" style="flex: 1;">Shanghai</span>
        <span class="lh-table__cell lh-table__cell--center" style="flex: 1;">32</span>
      </div>
      <div class="lh-table__row">
        <span class="lh-table__cell" style="flex: 1;">Wang Wu</span>
        <span class="lh-table__cell" style="flex: 1;">Shenzhen</span>
        <span class="lh-table__cell lh-table__cell--center" style="flex: 1;">25</span>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

```xml
<lh-table data="{{data}}" columns="{{columns}}" stripe="{{true}}" border="{{true}}"></lh-table>
```

```ts
Page({
  data: {
    columns: [
      { prop: 'name', label: 'Name', width: 120 },
      {
        prop: 'info',
        label: 'Info group',
        children: [
          { prop: 'age', label: 'Age', width: 100, sortable: true },
          { prop: 'city', label: 'City', width: 140 },
        ],
      },
    ],
    data: [{ id: 1, name: 'Zhang San', age: 30, city: 'Beijing' }],
  },
})
```

Configure `columns.children` to get multi-level headers (unlimited nesting; the header lays rows
out per level via grid positioning); a `sortable` column sorts on header tap (none → asc → desc →
none loop); a `filters` column shows a filter trigger (two-step commit: draft → confirm).

## Virtual scrolling

```xml
<lh-table data="{{data}}" columns="{{columns}}" height="{{240}}"></lh-table>
```

After `height` is set, virtual scrolling is enabled (the body uses a phantom element to hold the
full height + a translated window, with fixed `row-height` row height and share `computeRange`
windowing), suitable for hundreds or thousands of rows.

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| data | Row data | array | `[]` |
| columns | Column configuration (`{prop, label, width?, align?, fixed?, sortable?, children?, filters?}`) | array | `[]` |
| height | Body height (setting it enables virtual scrolling; a number is px, a string is a CSS length. The property is declared as `type: null` for any type, so both numbers and strings can be passed) | number \| string | `null` |
| max-height | Maximum height in non-virtual mode (same convention as above) | number \| string | `null` |
| row-height | Virtual scrolling row height | number | `48` |
| stripe | Zebra striping (the template adds an `--even` class by index) | boolean | `false` |
| border | Cell borders | boolean | `false` |
| size | Size `small` / `default` / `large` | string | `default` |
| row-key | Row key field name | string | `id` |
| default-sort-prop | Default sort column | string | `''` |
| default-sort-order | Default sort direction | string | — |
| default-filtered-values | Default filter state (keyed by column prop) | object | `{}` |
| filtered-values | Controlled filter state (controlled when not null) | object | `null` |

## Events

| Event | Description | Callback |
| --- | --- | --- |
| sort-change | Sort change | `{ prop, order }` |
| filter-change | Filter change | `{ prop, values }` |
| update:filtered-values | Filter state change | `{ value }` |
| row-click | Row click | `{ row }` |

## On-device degradation

- Fixed-column sticky is dropped (the `fixed` modifier class is still emitted, but inline offsets
  are unreliable on this platform, same as the uniapp MP branch); column width dragging
  (resizable) and keyboard stepping are not adopted
- `sorter` / `formatter` / `filterMethod` are functions and cannot be passed across properties,
  so they are not adopted (sorting uses the share default comparison; filtering falls back to
  exact prop equality)
- Passing a non-null object to the controlled `filtered-values` enables control (filtering only
  emits `update:filtered-values`; after writing back, the view is driven by the observer);
  otherwise the internal state is initialized from `default-filtered-values`; the `slot` custom
  cell is not adopted (cell copy goes through `getCellValue`); horizontal scrolling requires all
  leaf columns to be resolvable to px (when columns without width or with percentage widths
  exist, the inner layer is not fixed-width and horizontal scrolling may not work — a registered
  platform limitation)
- The copy comes from share locales (`table.empty` / `table.filterReset` /
  `table.filterConfirm`), switched via `<lh-config-provider locale="en-US">` or
  `setLhConfig({ locale })`, falling back to Chinese when no locale matches
- The filter panel position is measured only once when opened and does not relocate on page
  scroll / size change (there is no unified scroll-size listening channel on this platform, same
  as the dropdown approach); if panel measurement fails, it closes automatically with a warning,
  to avoid the inconsistent state of "mask visible, panel invisible"
