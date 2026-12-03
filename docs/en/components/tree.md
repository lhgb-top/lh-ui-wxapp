# Tree

Flat rendering: `flattenTree` expands the tree into a visible list by expanded keys, and
indentation is carried by inline padding (`level × 18 + 8`). Cascaded checking (parent-child
linkage / check-strictly) runs through share core pure functions. Virtual mode is carried by a
`scroll-view` + a fixed 34px row height for windowing.

<div class="sim-frame">
  <div class="lh-tree">
    <div class="lh-tree__scroll">
      <div class="lh-tree-node lh-tree-node--selected" style="padding-left: 8px;">
        <span class="lh-tree-node__arrow lh-tree-node__arrow--expanded">▸</span>
        <span class="lh-tree-node__label">Directory one</span>
      </div>
      <div class="lh-tree-node" style="padding-left: 26px;">
        <span class="lh-tree-node__arrow">▸</span>
        <span class="lh-tree-node__label">Subdirectory 1-1</span>
      </div>
      <div class="lh-tree-node" style="padding-left: 26px;">
        <span class="lh-tree-node__checkbox lh-tree-node__checkbox--checked"></span>
        <span class="lh-tree-node__label">Subdirectory 1-2 (checked)</span>
      </div>
      <div class="lh-tree-node lh-tree-node--disabled" style="padding-left: 8px; opacity: 0.5;">
        <span class="lh-tree-node__arrow">▸</span>
        <span class="lh-tree-node__label">Directory two (disabled)</span>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

```xml
<lh-tree data="{{data}}" default-expanded-keys="{{['1']}}" bind:select="onSelect"></lh-tree>
```

```ts
Page({
  data: {
    data: [
      { key: '1', label: 'Level 1 node 1', children: [{ key: '1-1', label: 'Level 2 node 1-1' }] },
      { key: '2', label: 'Level 1 node 2' },
    ],
  },
  onSelect(event: { detail?: { key?: string } }) {
    console.log('select', event.detail?.key)
  },
})
```

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| data | Tree data (`{key, label, children?, disabled?, isLeaf?}`) | array | `[]` |
| show-checkbox | Show checkboxes | boolean | `false` |
| multiple | Multi-select (tapping a node toggles selection instead of replacing it) | boolean | `false` |
| expand-on-click-node | Expand / collapse when a non-leaf node is tapped | boolean | `false` |
| default-expanded-keys | Keys expanded by default | array | `[]` |
| default-selected-keys | Keys selected by default | array | `[]` |
| default-checked-keys | Keys checked by default | array | `[]` |
| expanded-keys | Controlled expanded keys (controlled when not null) | array | `null` |
| selected-keys | Controlled selected keys (controlled when not null) | array | `null` |
| checked-keys | Controlled checked keys (controlled when not null) | array | `null` |
| check-strictly | Parent and child checking are not linked | boolean | `false` |
| disabled | Disable the whole tree | boolean | `false` |
| virtual | Virtualization for large data volumes | boolean | `false` |
| virtual-height | Virtualized scroll-view height (px) | number | `300` |

## Events

| Event | Description | Callback |
| --- | --- | --- |
| select | Selection change | `{ key, selectedKeys }` |
| check | Check change | `{ key, checkedKeys }` |
| expand | Expand change | `{ key, expanded, expandedKeys }` |
| node-click | Node click | `{ key }` |

## On-device degradation

- `lazy` lazy loading and the `load` callback are not adopted (functions cannot be passed across
  properties)
- Controlled mode: passing a non-null array to `expanded-keys` / `selected-keys` /
  `checked-keys` enables control (toggles only emit `update:expanded-keys` and similar events;
  after writing back, the view is driven by the observer); when not passed (null), the internal
  state is initialized from `default-*-keys` (uncontrolled convention); the `node` named slot
  is not adopted (the label is self-drawn); keyboard navigation is not adopted
