# Descriptions

Displays grouped read-only information in a table layout: label + content, with multiple columns and column spans.

<div class="sim-frame">
  <div style="padding-top: 12px;" class="lh-descriptions">
    <div class="lh-descriptions__header">Account information</div>
    <div class="lh-descriptions__body">
      <div class="lh-descriptions__row" style="display: flex;">
        <div class="lh-descriptions__label" style="flex: 0 0 16.6667%;">Username</div>
        <div class="lh-descriptions__content" style="flex: 0 0 16.6667%;">lhgb</div>
        <div class="lh-descriptions__label" style="flex: 0 0 16.6667%;">Role</div>
        <div class="lh-descriptions__content" style="flex: 0 0 16.6667%;">Maintainer</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

```xml
<lh-descriptions
  title="Account information"
  items="{{items}}"
></lh-descriptions>
```

```ts
Page({
  data: {
    items: [
      { label: 'Username', value: 'lhgb' },
      { label: 'Role', value: 'Maintainer' },
      { label: 'Repository', value: 'lh-ui-wxapp', span: 2 },
    ],
  },
})
```

## Bordered

```xml
<lh-descriptions title="Bordered" column="2" border items="{{items}}"></lh-descriptions>
```

Items wrap by normalized `span` (defaults to 1, clamped when it exceeds the column width); the last row is auto-filled when not full.

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| title | Title | string | — |
| column | Number of columns per row | number | `3` |
| border | Show border | boolean | `false` |
| items | Item list (`label` / `value` / `span`) | array | `[]` |

## Item fields

| Field | Description | Type | Default |
| --- | --- | --- | --- |
| label | Item label | string | — |
| value | Item content | string / number | — |
| span | Columns occupied (defaults to 1, clamped when it exceeds column) | number | — |
