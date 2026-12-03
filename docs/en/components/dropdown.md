# Dropdown

Folds actions or menus into a dropdown menu.

<div class="sim-frame">
  <div style="padding-top: 12px;">
    <span class="lh-dropdown">Dropdown ▾</span>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

```xml
<lh-dropdown bind:command="onCommand">
  <lh-button size="small">Dropdown ▾</lh-button>
  <view slot="menu">
    <lh-dropdown-item command="action-1">Action one</lh-dropdown-item>
    <lh-dropdown-item command="action-2" divided>Action two</lh-dropdown-item>
    <lh-dropdown-item command="action-3" disabled>Action three</lh-dropdown-item>
  </view>
</lh-dropdown>
```

The default slot hosts the trigger; menu items go inside the `menu` named slot. The menu is hosted by `lh-root-portal` (two-frame async measurement aligned with share computePosition), with an in-page transparent mask handling close-on-outside-tap.

```ts
Page({
  onCommand(event) { console.log(event.detail.command) },
})
```

## Trigger

```xml
<!-- hover / focus degrade to tap toggling on this platform -->
<lh-dropdown trigger="hover"></lh-dropdown>
<!-- contextmenu is carried by longpress -->
<lh-dropdown trigger="contextmenu"></lh-dropdown>
```

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| trigger | Trigger method (`click` / `hover` / `contextmenu`) | string | `click` |
| placement | Pop placement (share's 12 placements) | string | `bottom-start` |
| visible | Whether to show (controlled, passed back via `bind:update:visible`) | boolean | `false` |
| disabled | Disabled | boolean | `false` |
| hide-on-click | Auto-closes after a menu item is tapped | boolean | `true` |
| popper-class | Extra class for the popup layer | string | — |
| max-height | Menu max height | string / number | — |

## Dropdown-item props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| command | Command value (emitted on tap) | string / number | — |
| disabled | Disabled | boolean | `false` |
| divided | Show a divider | boolean | `false` |

## Events

| Event | Description | Callback |
| --- | --- | --- |
| update:visible | Visibility change | `{ value }` |
| command | Menu item tapped | `{ command }` |
| visible-change | Visibility change | `{ visible }` |

## Slots

| Slot | Description |
| --- | --- |
| default | Trigger |
| menu | Menu content (lh-dropdown-item) |

::: tip On-device degradation
The menu does not collapse automatically when the trigger scrolls out of the viewport (there is no unified scroll / resize listening channel); enter / leave transitions are not bound.
:::
