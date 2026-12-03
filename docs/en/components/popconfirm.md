# Popconfirm

Tap an element to pop up a confirmation bubble, carrying medium-risk immediate
confirmation actions.

<div class="sim-frame">
  <div style="padding-top: 12px;">
    <span class="lh-popover__popper" style="position: static; display: inline-block; padding: 10px 14px; background: #fff; border: 1px solid #dcdfe6; border-radius: 4px; box-shadow: 0 2px 8px rgba(0,0,0,0.08);">
      <div class="lh-popconfirm__main">
        <span class="lh-popconfirm__icon lh-iconfont lh-iconfont--warning" style="color: var(--lh-warning-color, #e6a23c); margin-right: 6px;"></span>
        <span class="lh-popconfirm__title">Are you sure you want to delete this record?</span>
      </div>
    </span>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

```xml
<lh-popconfirm
  title="Are you sure you want to delete this record?"
  confirm-text="Delete"
  cancel-text="Think again"
  bind:confirm="onConfirm"
  bind:cancel="onCancel"
>
  <lh-button size="small">Delete</lh-button>
</lh-popconfirm>
```

The overlay goes through root-portal + two-frame async measurement (share
computePosition placement flipping); an in-page transparent mask handles closing
on outside taps (**mask closing does not emit cancel**).

## Semantic types

```xml
<lh-popconfirm type="info" placement="bottom"></lh-popconfirm>
<lh-popconfirm type="danger" placement="right"></lh-popconfirm>
```

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| title | Confirmation content | string | — |
| type | Semantic type (`info` / `warning` / `danger`) | string | `warning` |
| placement | Pop-up placement (share's 12 placements) | string | `top` |
| trigger | Trigger method (hover / focus degrade to tap on this platform) | string | `click` |
| visible | Whether to show (controlled) | boolean | `false` |
| disabled | Disabled | boolean | `false` |
| show-icon | Show the semantic icon | boolean | `true` |
| confirm-text | Confirm button text | string | `确定` |
| cancel-text | Cancel button text | string | `取消` |

## Slots

| Slot | Description |
| --- | --- |
| default | Trigger |

## Events

| Event | Description | Callback |
| --- | --- | --- |
| update:visible | Visibility change | `{ value }` |
| confirm | Confirm tapped | — |
| cancel | Cancel tapped (not emitted on mask close) | — |
| show / hide | Show / hide | — |
