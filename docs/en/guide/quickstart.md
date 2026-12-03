# Quick Start

## A minimal page

`pages/index/index.json`:

```json
{
 "navigationBarTitleText": "Home",
 "usingComponents": {
   "lh-button": "@lh-ui/wxapp/dist/components/lh-button/lh-button"
 }
}
```

`pages/index/index.wxml`:

```xml
<view style="padding: 16px;">
  <lh-button type="primary" bind:click="onTap">Click me</lh-button>
</view>
```

`pages/index/index.ts`:

```ts
Page({
  onTap() {
    wx.showToast({ title: 'clicked', icon: 'none' })
  },
})
```

## Imperative services (message / loading)

Mini Programs have no way to dynamically mount nodes, so the imperative services use a **mount-point component pattern**: just place the host components in the page wxml (omitting them will not throw; it only triggers a development-time `console.warn`):

```xml
<lh-message-host />
<lh-loading-host />
```

```ts
import { openLhMessage } from '@lh-ui/wxapp'
import { closeLhLoading, showLhLoading } from '@lh-ui/wxapp'

Page({
  onSave() {
    openLhMessage.success('Saved')
  },
  onSubmit() {
    showLhLoading({ text: 'Submitting' })
    setTimeout(() => closeLhLoading(), 1500)
  },
})
```

## props / event naming alignment

The props and event names of every component are aligned one-to-one with the vue3 / react / uniapp editions (the contract source of truth is `@lh-ui/share`'s `src/core/<component>/types.ts`); cross-platform migration only requires changing the template syntax. Naming conventions:

- Attributes are always **kebab-case** (`label-position`, `show-word-limit`), matching Mini Program template conventions
- Events are always **bind:&lt;name&gt;** (`bind:click`, `bind:change`, `bind:close`)
- Boolean attributes follow the Mini Program style (`disabled`, `plain` — writing them out means true)
