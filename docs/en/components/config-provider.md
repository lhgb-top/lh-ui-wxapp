# ConfigProvider

MP has no provide/inject; global configuration goes through a **JS module singleton + event emission** (same origin as the pure event-emitter form of share's LhLocale).

<div class="sim-frame dark">
  <p style="font-size: 13px; margin-bottom: 12px;">mode="dark" wrapper: the .dark class switches dark tokens along the cascade</p>
  <div style="display: flex; gap: 8px; margin-bottom: 12px;">
    <button class="lh-button lh-button--primary lh-button--medium">Primary</button>
    <button class="lh-button lh-button--default lh-button--medium">Default</button>
  </div>
  <div class="lh-tag lh-tag--primary">Tag in dark mode</div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect (the theme switch in the top-right corner lets you compare against light mode)</p>

## JS configuration (recommended)

`app.ts`:

```ts
import { setLhConfig } from '@lh-ui/wxapp'

App({
  onLaunch() {
    setLhConfig({
      size: 'medium',      // Global size fallback
      zIndex: 2000,        // Overlay z-index base
      locale: 'zh-CN',     // Locale
      theme: 'cerblue',    // Theme preset name
    })
  },
})
```

Read or subscribe to changes anywhere:

```ts
import { getLhConfig, onLhConfigChange } from '@lh-ui/wxapp'

const current = getLhConfig()
const unsubscribe = onLhConfigChange((next) => {
  console.log('Config changed', next)
})
```

## View wrapper (dark mode)

Dark tokens take effect through the `.dark` class cascade. Wrapping a single component switches the light/dark mode for the whole subtree:

```xml
<lh-config-provider mode="dark">
  <view>...</view>
</lh-config-provider>
```

## API

| Method / property | Description |
| --- | --- |
| `setLhConfig(patch)` | Merges the patch into the config and notifies listeners |
| `getLhConfig()` | Reads the current config (read-only view) |
| `onLhConfigChange(fn)` | Subscribes to changes; returns an unsubscribe function |

## ConfigProvider Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| mode | Theme mode (light / dark) | string | `light` |
| locale | Locale (BCP-47, e.g. `zh-CN` / `en-US`; when non-empty it is written into the config singleton and linked into share lhlocale, and components with wired-in copy switch immediately) | string | `''` |

Two equivalent forms of locale injection:

```xml
<lh-config-provider locale="en-US">...</lh-config-provider>
```

```ts
setLhConfig({ locale: 'en-US' })
```

Components with wired-in copy (table / date-picker / time-picker / transfer / pagination) re-render automatically on locale change; components without wired-in copy keep the Chinese fallback.

## Slots

| Slot | Description |
| --- | --- |
| default | Page content to wrap (in view mode the dark cascade applies to the subtree) |
