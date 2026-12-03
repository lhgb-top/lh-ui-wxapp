# Collapse

Collapses content areas into foldable panels. Active-key toggling / accordion / item class names all run through share core pure functions (`toggleCollapseKey` / `getCollapseItemClassNames` as the source of truth).

<div class="sim-frame">
  <div class="lh-collapse">
    <div class="lh-collapse__item lh-collapse__item--active">
      <div class="lh-collapse__header-wrap">
        <div class="lh-collapse__header">
          <span style="flex: 1;">Consistency</span>
          <span class="lh-collapse__arrow" style="display: inline-block; transform: rotate(180deg);">▾</span>
        </div>
      </div>
      <div class="lh-collapse__wrap">
        <div class="lh-collapse__content">Consistent with real life: keep the flow and logic consistent with real life, following the language and concepts users are used to.</div>
      </div>
    </div>
    <div class="lh-collapse__item">
      <div class="lh-collapse__header-wrap">
        <div class="lh-collapse__header">
          <span style="flex: 1;">Feedback</span>
          <span class="lh-collapse__arrow" style="display: inline-block;">▾</span>
        </div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

```xml
<lh-collapse bind:change="onChange">
  <lh-collapse-item title="Consistency" name="1">
    Consistent with real life: follow the language and concepts users are used to.
  </lh-collapse-item>
  <lh-collapse-item title="Feedback" name="2">
    Control feedback: let users clearly perceive their own actions through interface styles and interaction motion.
  </lh-collapse-item>
</lh-collapse>
```

```ts
Page({
  onChange(event: { detail?: { value?: Array<string | number> } }) {
    console.log('Active keys changed:', event.detail?.value ?? [])
  },
})
```

Uncontrolled semantics: when `model-value` is non-empty the controlled mode takes effect; otherwise the internal state is initialized from `default-active-keys`; a toggle fires both `update:model-value` and `change`.

## Accordion

`accordion` keeps at most one active item at a time (collapsing all is allowed):

```xml
<lh-collapse accordion="{{true}}" default-active-keys="{{['1']}}">
  <lh-collapse-item title="Item one" name="1">Content one</lh-collapse-item>
  <lh-collapse-item title="Item two" name="2">Content two</lh-collapse-item>
</lh-collapse>
```

## CollapseItem

`title` is the title fallback copy (the `title` slot takes precedence); `name` is the unique key of the item, falling back to the relations index when omitted; `disabled` disables toggling.

## Props —— Collapse

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| model-value | Controlled active keys (single value or array; controlled when non-empty) | string / number / array | `[]` |
| accordion | Accordion (at most one active item; all-collapsed allowed) | boolean | `false` |
| default-active-keys | Initial active keys (initial value of the internal state in uncontrolled mode) | array | `[]` |

## Props —— CollapseItem

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| title | Title (fallback copy for the title slot) | string | `''` |
| disabled | Disabled (cannot toggle) | boolean | `false` |
| name | Unique key (falls back to the relations index when omitted) | string / number | — |

## Events —— Collapse

| Event | Description | Callback |
| --- | --- | --- |
| update:model-value | Active keys changed | `{ value }` |
| change | Active keys changed | `{ value }` |

## Events —— CollapseItem

| Event | Description | Callback |
| --- | --- | --- |
| bind:click | Header tap (not triggered while disabled) | `{ key }` |

## Slots —— CollapseItem

| Slot | Description |
| --- | --- |
| default | Collapsed content |
| title | Title (falls back to the title prop) |

## On-device degradation

- The height transition animation is not adopted: share does the height transition with the `grid-template-rows` 0fr/1fr trick to measure height without JS; on this platform the content area simply opens and closes via `wx:if` (no animation), while the arrow rotation modifier class still applies
- aria attributes are not adopted (no MP accessibility attribute channel)
