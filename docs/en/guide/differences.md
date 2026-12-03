# Differences from vue3 / uniapp

lh-ui-wxapp shares the same contract source of truth (share's `core/<name>/types.ts`) and the same SCSS style source with the vue3 edition (lh-ui-plus) and the uniapp edition. **API naming, BEM class names, and tokens are fully aligned**; the differences all stem from the boundary between the native Mini Program runtime and the Vue runtime. Use this page as a checklist when migrating components.

## Component model

| Dimension | vue3 / uniapp | wxapp |
| --- | --- | --- |
| Rendering carrier | Vue components / uni SFC | Native `Component` constructor + WXML/WXSS/WXS |
| Component registration | Global / local import | Explicit `usingComponents` declaration in the page json (on-demand by nature) |
| Template syntax | Vue templates | WXML (`wx:if` / `wx:for`) |
| Complex class computation | computed | Precompute in observers and put into data, or inline WXS |

## Data and events

- **No v-model**: form components are always explicitly controlled — pass the `value` attribute and write back via the `bind:change` event; the state is held by the consumer (see each component example's companion `Page({ data })` code).
- **Event naming aligned with vue3**: `bind:click`, `bind:change`, `bind:close`, etc., dispatched internally with `triggerEvent`; `detail` carries the callback payload.
- **No provide/inject**: global configuration (size / zIndex / locale / theme) goes through the [ConfigProvider](/components/config-provider) JS module singleton (`setLhConfig` / `getLhConfig`), set once at startup in `app.ts`.

## Styles

- **WXSS is a CSS subset**: the share style source is purified at build time — `:root` → `page`, dark `[data-theme='dark']` → `page.dark`, H5-only rules (`:hover` / `:focus` / `::placeholder` / `@media prefers-*`) are dropped, logical properties (margin-inline-start, etc.) are replaced with equivalent physical properties, and `:not()` and wildcards are mapped or stripped. Purification is hard-enforced by the CI gate `verify:wxss`.
- **px straight through**: consistent with uniapp's D-1 decision, rpx is not used (convert yourself if you need rpx).
- **Colors are always `var(--lh-*, fallback)`**: theme tokens are injected by `src/theme/index.wxss` (`@import` it from your app.wxss); dark mode cascades along `page.dark` or the ConfigProvider-wrapped `.dark` class.
- **Icons are an iconfont font** (base64 embedded), not svg — the Mini Program does not support `<svg>`.

## Behavioral differences

- **Global configuration timing**: components read the global size fallback when computing classes; mounted instances only recompute when their own attributes change. The common pattern of calling `setLhConfig` once at `app.ts` startup is unaffected; if you change the global config at runtime and want existing instances to update immediately, trigger an attribute update or rebuild the node.
- **Overlay components** (Dialog, etc.) block scroll penetration with `catchtouchmove`; there are no `position: fixed` parent-chain issues, but desktop interactions like closing with ESC do not apply.
- **WeChat open capabilities**: Button forwards `open-type` (getUserInfo / getPhoneNumber / share, etc.), and the callback is uniformly available via `bind:opentypeevent` with the raw detail — this attribute does not exist in the vue3 edition.
