# Alert

Statically displays warning information: a semantic icon, title, description, and an optional close action.

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 12px; padding-top: 12px;">
    <div class="lh-alert lh-alert--info">
      <div class="lh-alert__content">
        <div class="lh-alert__title">Info notice</div>
        <div class="lh-alert__description">This is an info-type alert.</div>
      </div>
    </div>
    <div class="lh-alert lh-alert--success">
      <div class="lh-alert__content">
        <div class="lh-alert__title">Success notice</div>
        <div class="lh-alert__description">The operation completed successfully.</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

```xml
<lh-alert type="info" title="Info notice" description="This is an info-type alert."></lh-alert>
<lh-alert type="success" title="Success notice"></lh-alert>
<lh-alert type="warning" title="Warning notice"></lh-alert>
<lh-alert type="danger" title="Error notice"></lh-alert>
```

## Icon and plain style

```xml
<lh-alert type="info" show-icon title="With icon"></lh-alert>
<lh-alert type="success" show-icon plain title="Plain + icon"></lh-alert>
```

## Closable

```xml
<lh-alert type="warning" closable title="Closable alert" bind:close="onAlertClose"></lh-alert>
```

After tapping the close node, the component hides itself and triggers the `close` event.

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| type | Semantic type (`info` / `success` / `warning` / `danger`) | string | `info` |
| title | Title (appends `--with-title` when present) | string | — |
| closable | Closable (renders the close node) | boolean | `false` |
| show-icon | Show the semantic icon | boolean | `false` |
| plain | Plain style | boolean | `false` |
| close-label | Accessibility label of the close node | string | — |

## Slots

| Slot | Description |
| --- | --- |
| default | Description content |

## Events

| Event | Description | Callback |
| --- | --- | --- |
| close | Triggered when the close node is tapped (the component hides itself at the same time) | — |
