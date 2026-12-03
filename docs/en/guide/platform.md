# Platform Capabilities and Verification

The capability boundaries of the native WeChat Mini Program runtime, the component library's adaptation strategy, and the real-verification process — because "unit tests passing ≠ usable in the Mini Program".

## Platform capability matrix (per-P0-component conclusions)

| Component | Native implementation | Degradation / notes |
| --- | --- | --- |
| button | built-in `<button>` tag + custom styles | keeps the open-type WeChat open capabilities; the callback is forwarded via `bind:opentypeevent` |
| icon | `<text class="lh-iconfont lh-iconfont--{name}">` + base64 font | no `<svg>` support; the iconfont pipeline shares its source with uniapp |
| input | built-in `<input>` tag (multiline is not open) | v-model corresponds to `bind:input` + controlled `value`; platform attributes are forwarded |
| tag | pure-styles `<view>` | no platform difference |
| checkbox / radio | self-drawn views (controllable styles, visually consistent with vue3) | group semantics are simulated with the component's internal `triggerEvent` |
| switch | self-drawn view | the built-in `<switch>` style is hard to unify; not used |
| dialog | page-level overlay + custom animation; `catchtouchmove` blocks scroll penetration | ESC closing does not work (no keyboard) |
| config-provider | JS module singleton + event emitter | no provide/inject |
| message / loading | mount-point components + module-level store push | place one host per page; a development-time warning fires when not mounted |

Adaptation conclusions for the M-w5 layout and basic components (delivered):

| Component | Native implementation | Degradation / notes |
| --- | --- | --- |
| divider | pure-styles `<view>` | the default slot's text is not detectable; use the `text` prop for text |
| space | `<view>` + gap tokens | sizes go through the share preset mapping |
| row / col | CSS Grid (`grid-column` inline positioning) | responsive breakpoints are not available (no matchMedia); gutter deferred |
| layout family | pure-container `<view>` | shared isolation reuses the purified lh-layout output; aside width is inline |
| avatar | `<image mode>` | fit→mode mapping; failure fallback chain icon→text |
| badge | pure-styles `<view>` | offset deferred |
| card | pure-styles `<view>` | no hover semantics; shadow=hover renders as always |
| empty | `<view>` + iconfont | no svg illustrations; iconfont as fallback |
| image | `<image mode>` + lazy-load | preview uses `wx.previewImage` (a self-drawn Viewer depends on teleport and is not delivered) |

## WXSS whitelist

The Mini Program silently drops unsupported styles (no errors; the rule just stops working). The component library defends with two layers:

1. **Build-time purification**: `build:styles` mechanically transforms the share style source into legal WXSS (see the style list in [Platform differences](/guide/differences)).
2. **Output gate**: `verify:wxss` scans every generated product (theme / iconfont / components / service hosts) and fails the build on wildcards, attribute selectors, `:not()`, `:nth-*`, bare tags, `:hover`, or `@media prefers-*`; it is a hard `prepublishOnly` gate.

## Real verification (irreplaceable)

Unit tests / typecheck / gates only cover the JS logic layer and the legality of the outputs — **visuals and interactions require the real-device loop**:

1. Open the `miniprogram/` directory in WeChat DevTools
2. Menu "Build npm" (this repo's demo mirror ships a preconfigured `miniprogram_npm/`; building overwrites it to a consistent form)
3. Compile and preview the home page, then walk each component's demo page
4. Focus areas: light/dark theme switching (the config-provider wraps the `.dark` cascade), overlay masks (dialog scroll penetration), and the imperative services (message / loading mount points)

## Minimum base library and project configuration

- The component library only uses basic component APIs (`Component` / WXS / CSS variables) and has no higher-order base library dependency; the demo project enables `lazyCodeLoading: requiredComponents` for on-demand injection.
- Consumer projects must support **npm build** and **CSS variables** (base library **≥ 3.5.0**, consistent with [Installation](/guide/installation)).
