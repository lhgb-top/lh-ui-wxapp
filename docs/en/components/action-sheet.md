# ActionSheet

Bottom rounded card menu: `items` list (adjacent entries sharing the same `group` form one group, disabled, danger color, secondary description) + optional top title + cancel button (hidden by an explicit empty string). Visibility is controlled (`model-value`, same contract as dialog); the overlay runs on this platform's overlay system (full-screen semi-transparent, `catchtouchmove` scroll lock same as dialog).

> **Platform difference (registered)**: the overlay `.lh-action-sheet__overlay` is a build-time inline patch (share styles only paint the panel itself; the overlay is carried by each platform's overlay system); enter/leave transitions are carried by the transform of the `--visible` modifier class (share styles as source of truth); the `cancel-text` default falls back to share locales (`actionSheet.cancel`, falls back to `Cancel` when unmatched).

<div class="sim-frame">
  <!-- The overlay class is fixed-position; degraded to local absolute positioning inside the simulator -->
  <div style="position: absolute; inset: 32px 12px; background: rgba(26, 26, 26, 0.4);">
    <div style="position: absolute; left: 0; right: 0; bottom: 0; background: #FFFFFF; border-top-left-radius: 8px; border-top-right-radius: 8px;">
      <div style="padding: 8px 16px; text-align: center; font-size: 14px; color: #8A8F99; border-bottom: 1px solid #EBEDF0;">Select an action</div>
      <div style="text-align: center; font-size: 16px; color: #1F1F1F; line-height: 48px; border-bottom: 1px solid #EBEDF0;">Take photo</div>
      <div style="text-align: center; font-size: 16px; color: #1F1F1F; line-height: 48px;">Choose from album</div>
      <div style="border-top: 8px solid #F2F3F5;">
        <div style="text-align: center; font-size: 16px; color: #C45656; line-height: 48px;">Delete</div>
      </div>
      <div style="border-top: 8px solid #F2F3F5;">
        <div style="text-align: center; font-size: 16px; color: #1F1F1F; line-height: 48px;">Cancel</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

`model-value` controls visibility; selecting an item emits `select` + `update:model-value`, the cancel button emits `cancel` + `update:model-value`, and an overlay tap (gated by `close-on-click-mask`) emits `update:model-value`:

```xml
<lh-button type="primary" bind:click="open">Open action sheet</lh-button>

<lh-action-sheet
  model-value="{{visible}}"
  items="{{items}}"
  title="Select an action"
  bind:select="onSelect"
  bind:cancel="onCancel"
  bind:update:model-value="onUpdate"
/>
```

```ts
Page({
  data: {
    visible: false,
    items: [
      { name: 'Take photo' },
      { name: 'Choose from album' },
    ],
  },
  open() { this.setData({ visible: true }) },
  onUpdate() { this.setData({ visible: false }) },
  onSelect(e) {
    console.log('selected', e.detail.index, e.detail.item.name)
  },
  onCancel() {
    console.log('cancel')
  },
})
```

## Grouping and disabled

Adjacent entries sharing the same `group` are merged into one level (a divider between groups); `index` still increments from 0 across groups; `disabled` entries are grayed out and non-interactive; `color: 'danger'` uses the danger color:

```xml
<lh-action-sheet
  model-value="{{visible}}"
  items="{{[
    { name: 'Save image', group: 'Actions' },
    { name: 'Share', group: 'Actions' },
    { name: 'Delete', group: 'Actions', color: 'danger' },
    { name: 'Not clickable', disabled: true },
  ]}}"
/>
```

## Secondary description and custom color

`subname` renders as a gray secondary line; when `color` is a literal color value it is applied inline to the text node (`'danger'` uses a modifier class):

```xml
<lh-action-sheet
  model-value="{{visible}}"
  items="{{[
    { name: 'Save', subname: 'Save to local album' },
    { name: 'Pin to top', color: '#B87800' },
  ]}}"
/>
```

## Cancel button

`cancel-text` renders `Cancel` by default (locales fallback) and is hidden by an explicit empty string:

```xml
<lh-action-sheet model-value="{{visible}}" items="{{items}}" cancel-text="Exit" />
<lh-action-sheet model-value="{{visible}}" items="{{items}}" cancel-text="" />
```

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| model-value | Visibility (controlled) | boolean | `false` |
| items | Action item list (see table below) | array | `[]` |
| title | Top title | string | `''` |
| cancel-text | Cancel button text (empty string hides it; default falls back to locales `Cancel`) | string | — |
| close-on-click-mask | Close on overlay tap | boolean | `true` |
| safe-area-inset-bottom | Bottom safe-area padding | boolean | `true` |

### items entry

| Field | Description | Type |
| --- | --- | --- |
| name | Display name | string |
| subname | Secondary description (gray second line) | string |
| disabled | Disable this entry (grayed out, not clickable) | boolean |
| color | Text color (`'danger'` danger color convention, or a literal color value) | string |
| group | Group key (adjacent entries with the same key form one group) | string |

## Events

| Event | Description | Callback |
| --- | --- | --- |
| select | Select an action item (disabled entries do not emit) | `{ index, item }` |
| cancel | Cancel button tap | — |
| update:model-value | Visibility change (controlled channel: select / cancel / overlay close) | `{ value }` |
