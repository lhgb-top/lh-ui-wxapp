# Installation

## Prerequisites

- WeChat DevTools (Stable build recommended)
- Mini Program base library ≥ 3.5.0

## Install via npm

Install in the Mini Program project root (the directory containing `project.config.json`):

```bash
npm i @lh-ui/wxapp @lh-ui/share
```

Then, in the WeChat DevTools menu: **Tools → Build npm** to generate `miniprogram_npm/`.

## Import the theme and icons

Import the tokens and iconfont in `app.wxss`. **Note the platform mechanism**: WXSS `@import` does not resolve npm package names (the package name → `miniprogram_npm` mapping only applies to `usingComponents` js/json), so wxss must use relative paths. Since `app.wxss` and `miniprogram_npm` both sit in the miniprogramRoot, write them uniformly as `./miniprogram_npm/...`:

```css
@import './miniprogram_npm/@lh-ui/wxapp/dist/theme/index.wxss';
@import './miniprogram_npm/@lh-ui/wxapp/dist/icon/iconfont.wxss';
```

> The `@lh-ui/share` runtime that the components depend on is resolved as cjs during the same Build npm pass — no manual import is required.

## On-demand component import

Declare `usingComponents` in the page or component `.json` (inherently on-demand; unused pages do not pay any bundle cost):

```json
{
 "usingComponents": {
   "lh-button": "@lh-ui/wxapp/dist/components/lh-button/lh-button"
 }
}
```

## Global configuration (optional)

Set the global size / theme / language in `app.ts` (aligned with the ConfigProvider of each platform):

```ts
import { setLhConfig } from '@lh-ui/wxapp'

App({
  onLaunch() {
    setLhConfig({ size: 'medium' })
  },
})
```
