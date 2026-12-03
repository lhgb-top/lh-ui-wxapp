# Notification

Global notification reminders, floating at the four corners of the page.

<div class="sim-frame">
  <div style="padding-top: 12px;">
    <span class="lh-notification lh-notification--top-right" style="position: static; display: inline-block;">
      <span class="lh-notification__item lh-notification__item--success" style="display: flex; gap: 8px; align-items: flex-start; padding: 12px 16px; background: #fff; border: 1px solid #ebeef5; border-radius: 4px; box-shadow: 0 2px 12px rgba(0,0,0,0.1);">
        <span class="lh-notification__icon lh-iconfont lh-iconfont--check" style="color: var(--lh-success-color, #67c23a);"></span>
        <span class="lh-notification__body">
          <span class="lh-notification__title" style="display: block; font-weight: 600;">Saved successfully</span>
        </span>
      </span>
    </span>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

Place one mount-point component on the page to use the imperative service:

```xml
<!-- One per page wxml is enough -->
<lh-notification-host></lh-notification-host>
```

```ts
import { openLhNotification } from '@lh-ui/wxapp'

const handle = openLhNotification({
  title: 'System notification',
  content: 'This is a notification message',
  type: 'info',
})
// Close early
handle.close()
```

## Semantic shorthand methods

```ts
openLhNotification.success('Saved successfully')
openLhNotification.info('Info title')
openLhNotification.warning('Storage space is running low')
openLhNotification.danger('Sync failed')
// error requires passing type directly (aligned with uniapp)
openLhNotification({ title: 'Error', type: 'error' })
```

## Position and persistence

```ts
openLhNotification({ title: 'Bottom-left', position: 'bottom-left', duration: 0 })
closeAllLhNotifications()
```

Four corner positions: `top-right` (default) / `top-left` / `bottom-right` / `bottom-left`; `duration: 0` never auto-closes and can only be closed manually.

## Global configuration

```ts
setLhNotificationConfig({ duration: 4500, offset: 20 })
```

## Options

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| title | Title (required) | string | — |
| content | Content | string | — |
| type | Semantic type | string | `info` |
| duration | Auto-close duration (0 = never) | number | Global config (default `4500`) |
| position | Position | string | `top-right` |
| show-close | Show the close button | boolean | `true` |
| onClick | Click callback (clicking the card only fires the callback; it does not close) | function | — |
| onClose | Close callback | function | — |

::: tip Platform mechanism
Aligned with this repo's message / loading imperative services: module-level store + listener-set
publish-subscribe; the auto-close timer lives on the host instance and is cleaned up on detach
(so that setData and callbacks do not linger after leaving the page). When no host is mounted,
service calls emit a development-time warning.
:::
