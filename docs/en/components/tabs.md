# Tabs

Separates content areas that are related but belong to different categories.

<div class="sim-frame">
  <div style="padding-top: 12px;" class="lh-tabs lh-tabs--top">
    <div class="lh-tabs__header">
      <div class="lh-tabs__tab lh-tabs__tab--active"><text>User</text></div>
      <div class="lh-tabs__tab"><text>Role</text></div>
    </div>
    <div class="lh-tabs__content" style="padding-top: 8px;">User management content</div>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

```xml
<lh-tabs model-value="{{activeName}}" bind:update:model-value="onTabChange">
  <lh-tab-pane name="a" label="User">User management content</lh-tab-pane>
  <lh-tab-pane name="b" label="Role">Role configuration content</lh-tab-pane>
  <lh-tab-pane name="c" label="Permissions" disabled>Permissions content</lh-tab-pane>
</lh-tabs>
```

The tab header is carried by a `scroll-view` (scroll-x) to prevent overflow; the panes are always
rendered and toggled with `hidden`. Tab records are registered and aggregated by `lh-tab-pane`
via relations (a label change notifies the container to re-collect).

## Card and closable

```xml
<lh-tabs model-value="{{name}}" type="card"></lh-tabs>
<lh-tabs closable bind:tab-remove="onRemove"></lh-tabs>
```

After `tab-remove` fires, the consumer removes the corresponding `lh-tab-pane` node.

## Tabs.props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| model-value | Active pane name (controlled, passed back via `bind:update:model-value`) | string | — |
| type | Style (`line` / `card`) | string | `line` |
| closable | Tabs are closable | boolean | `false` |
| addable | Addable | boolean | `false` |
| tab-position | Tab header position (`top` / `bottom`) | string | `top` |

## Tab-pane.props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| name | Pane name (unique identifier) | string | — |
| label | Tab header text | string | — |
| disabled | Disabled (header is not clickable) | boolean | `false` |

## Events

| Event | Description | Callback |
| --- | --- | --- |
| update:model-value | Active pane change | `{ value }` |
| tab-change | Active pane change | `{ name }` |
| tab-remove | Close button tap | `{ name }` |
| tab-add | Add button tap | — |

::: tip On-device degradation
Keyboard navigation (roving tabindex) is not adopted; the `lazy` / `before-leave` /
`editable` / `border-card` features of plus are not provided (consistent with the uniapp
porting decision).
:::
