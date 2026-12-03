# MenuItemGroup

Menu group container (purely presentational): a group title + the menu item list
inside the group, used together with `lh-menu`; the title can come from the `title`
attribute or the `title` slot.

<div class="sim-frame">
  <div style="width: 240px;">
    <div style="font-size: 12px; color: var(--lh-text-secondary, #8A8A8A); padding: 8px 12px;">Subject</div>
    <div style="padding: 8px 16px; background: var(--lh-primary-color-bg, rgba(43,76,124,0.08)); color: var(--lh-primary-color, #2B4C7C);">水墨</div>
    <div style="padding: 8px 16px;">丹青</div>
    <div style="font-size: 12px; color: var(--lh-text-secondary, #8A8A8A); padding: 8px 12px;">Technique</div>
    <div style="padding: 8px 16px;">Fine brushwork</div>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

```xml
<lh-menu model-value="{{active}}" bind:select="onSelect">
  <lh-menu-item-group title="Subject">
    <lh-menu-item index="ink">水墨</lh-menu-item>
    <lh-menu-item index="danqing">丹青</lh-menu-item>
  </lh-menu-item-group>
  <lh-menu-item-group>
    <view slot="title">Slot title</view>
    <lh-menu-item index="gongbi">Fine brushwork</lh-menu-item>
  </lh-menu-item-group>
</lh-menu>
```

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| title | Group title (the title slot also works) | `string` | `''` |

## Slots

| Slot | Description |
| --- | --- |
| default | Menu items inside the group (lh-menu-item / lh-sub-menu) |
| title | Group title (overrides the title attribute) |

## Accessibility

- The list container carries `aria-role="group"`; the title is a plain text node
