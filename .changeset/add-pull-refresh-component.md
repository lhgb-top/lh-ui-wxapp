---
'@lh-ui/wxapp': minor
---

新增 `lh-pull-refresh` 下拉刷新组件（新组件族批次 1）：

- **形态**：scroll-view refresher 事件映射（refresher-enabled /
  refresher-triggered 受控、bindrefresherrefresh 到顶触发），状态机与
  文案派生全部消费 `@lh-ui/share/lib/core/pull-refresh/logic` 纯逻辑
- **事件**：input（触发时回写 true，v-model 路径）+ refresh（到顶触发）
- **Slots**：default（内容）+ head（自定义头部）
- 平台差异登记：alipay 端无 refresher，降级页面级 onPullDownRefresh；
  demo 页与 docs 页同步登记；单测覆盖视图状态映射 + 语言包兜底 +
  properties 默认值
