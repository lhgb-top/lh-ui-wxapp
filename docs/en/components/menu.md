# Menu

A menu list that provides navigation for pages and features.

<div class="sim-frame">
  <div style="padding-top: 12px;" class="lh-menu lh-menu--vertical">
    <div class="lh-menu-item">Workspace</div>
    <div class="lh-sub-menu lh-sub-menu--opened">
      <div class="lh-sub-menu__title"><text>Component library</text><text class="lh-sub-menu__arrow">▾</text></div>
    </div>
    <div class="lh-menu-item lh-menu-item--active">Navigation batch</div>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage (vertical inline)

```xml
<lh-menu model-value="{{active}}" default-openeds="{{openeds}}" bind:select="onSelect">
  <lh-menu-item index="1-1">Workspace</lh-menu-item>
  <lh-sub-menu index="1" title="Component library">
    <lh-menu-item index="1-2">Basic components</lh-menu-item>
    <lh-menu-item index="1-3">Data display</lh-menu-item>
  </lh-sub-menu>
  <lh-menu-item index="2-1">Navigation batch</lh-menu-item>
</lh-menu>
```

## Horizontal (fly-out panel)

```xml
<lh-menu mode="horizontal" model-value="home" bind:select="onSelect">
  <lh-menu-item index="home">Home</lh-menu-item>
  <lh-sub-menu index="components" title="Components">
    <lh-menu-item index="button">Button</lh-menu-item>
  </lh-sub-menu>
</lh-menu>
```

In horizontal / collapsed mode, the sub-menu's fly-out panel is carried by
`lh-root-portal` (two-frame async measurement, aligned with share computePosition),
and an in-page transparent mask handles closing on outside taps.

## Menu.props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| model-value | Active item index (controlled; passed back via `bind:update:model-value`) | string | — |
| mode | Mode (`horizontal` / `vertical`) | string | `vertical` |
| collapse | Collapsed (sub-menus switch to fly-out panels) | boolean | `false` |
| default-openeds | List of sub-menu indexes open by default | string[] | `[]` |
| openeds | Controlled open list (enabled when non-empty) | string[] | `[]` |
| unique-opened | Keep only one sub-menu open at a time | boolean | `false` |

## Menu-item / Sub-menu.props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| index | Unique identifier (required) | string | — |
| title | Title (sub-menu) | string | — |
| disabled | Disabled | boolean | `false` |

## Events

| Event | Description | Callback |
| --- | --- | --- |
| update:model-value | Active item change | `{ value }` |
| select | Selected item | `{ index, indexPath }` |
| update:openeds | Open list change (controlled mode) | `{ value }` |
| open / close | Sub-menu expanded / collapsed | `{ index, indexPath }` |

::: tip Deferred on this platform
Nested sub-menus (a sub-menu inside another sub-menu) are not supported for now: the
mini-program relations mechanism cannot declare both the parent and child ends
against the same target at once. Hover expansion is H5-only; on this platform the
toggle is always tap-based.
:::
