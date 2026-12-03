---
layout: home

hero:
  name: lh-ui-wxapp
  text: Native WeChat Mini Program UI Library
  tagline: Component constructor + WXML/WXSS/WXS, zero third-party framework dependency, APIs aligned with the vue3 / react / uniapp editions
  actions:
    - theme: brand
      text: Quick Start
      link: /guide/quickstart
    - theme: alt
      text: Installation
      link: /guide/installation

features:
  - title: Purely native, zero framework
    details: Built on the Mini Program's native Component constructor and template syntax — no uni-app / Vue / Taro or any third-party runtime framework.
  - title: Family shared layer
    details: 'The only runtime dependency is @lh-ui/share: core pure functions and the single BEM style source, reusing tokens and the design language, with APIs aligned across every edition.'
  - title: Source distribution
    details: Distributed as npm source, ready after DevTools "Build npm"; the TS source is compiled to js for publication and consumed directly by the Mini Program runtime.
  - title: WXSS gate
    details: Build-time SCSS purification pipeline + the verify:wxss whitelist gate (same source as uniapp, kept in sync across three editions) — zero banned forms slip through.
---
