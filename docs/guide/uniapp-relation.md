# 与 lh-ui-uniapp 的关系

`@lh-ui/wxapp` 与 `@lh-ui/uniapp` 同属 lh-ui 家族 web 血脉，都服务微信小程序，
但定位**并行不替代**：

| 维度 | lh-ui-uniapp | lh-ui-wxapp |
| --- | --- | --- |
| 技术栈 | uni-app（Vue 3 语法，编译到 H5 + 微信小程序） | 微信小程序原生（Component + WXML/WXSS/WXS） |
| 适用工程 | 一套代码跨端（H5 + 小程序） | 纯微信小程序原生工程 |
| 运行时依赖 | vue3 运行时（uni-app 编译链） | **零第三方框架**，只有 `@lh-ui/share` |
| 组件形态 | easycom SFC 源码（`.vue`） | 原生组件目录（`.ts` + `.wxml` + `.wxss` + `.json`） |
| 分发 | npm 源码（easycom 路径） | npm 源码（`usingComponents` 声明） |
| 真验证 | uni-app 编译 + 开发者工具 | 开发者工具直接打开 demo 工程 |

## 选择建议

- 工程需要 H5 与小程序共享代码 → **uniapp**
- 纯微信小程序工程、追求零框架开销与原生生态直连 → **wxapp**

## 共享资产

两端共享 `@lh-ui/share` 的 core 纯函数、locales 文案与 SCSS 唯一样式源；样式净化管线
（`build-styles`）、`verify-wxss` 白名单门禁与 iconfont 管线**同源、三端同步**
（uniapp / wxapp / alipay），改一处需三仓同步。
