# Relationship with lh-ui-uniapp

`@lh-ui/wxapp` and `@lh-ui/uniapp` both belong to the lh-ui family's web bloodline and both serve WeChat Mini Programs, but they are positioned as **parallel, not mutually exclusive**:

| Dimension | lh-ui-uniapp | lh-ui-wxapp |
| --- | --- | --- |
| Tech stack | uni-app (Vue 3 syntax, compiles to H5 + WeChat Mini Program) | Native WeChat Mini Program (Component + WXML/WXSS/WXS) |
| Suitable projects | One codebase across platforms (H5 + Mini Program) | Pure native WeChat Mini Program projects |
| Runtime dependencies | vue3 runtime (uni-app compile chain) | **Zero third-party frameworks**, only `@lh-ui/share` |
| Component form | easycom SFC source (`.vue`) | Native component directories (`.ts` + `.wxml` + `.wxss` + `.json`) |
| Distribution | npm source (easycom paths) | npm source (`usingComponents` declarations) |
| Real verification | uni-app compile + DevTools | Open the demo project directly in DevTools |

## How to choose

- The project needs to share code between H5 and the Mini Program → **uniapp**
- A pure WeChat Mini Program project, pursuing zero-framework overhead and a direct connection to the native ecosystem → **wxapp**

## Shared assets

The two editions share `@lh-ui/share`'s core pure functions, locales copy, and the single SCSS style source; the style purification pipeline (`build-styles`), the `verify:wxss` whitelist gate, and the iconfont pipeline are **same-source and kept in sync across the three editions** (uniapp / wxapp / alipay) — a change in one must be synchronized to all three repos.
