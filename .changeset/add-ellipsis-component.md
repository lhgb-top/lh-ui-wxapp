---
'@lh-ui/wxapp': minor
---

新增 `lh-ellipsis` 组件：多行 CSS line-clamp（`--lh-ellipsis-rows` 变量）+ middle 位置 JS 截断（`truncateMiddle`），支持 expandable 展开/收起（受控 `expanded` 属性 / 非受控内部态）、自定义 action-text、i18n action 文案与 aria 无障碍标签。事件 `change`（detail: { expanded }）与 `clickaction`。截断与状态逻辑消费 `@lh-ui/share` core 纯函数（cjs lib 产物），无平台特化。含 demo 页（pages/ellipsis）+ docs 页（含 HTML 模拟器）+ 注册表守卫 + 13 例测试。另补登批次 1 五组件（list/search/pull-refresh/index-bar/watermark）的 docs 侧边栏「新组件族」分组（此前漏登）。
