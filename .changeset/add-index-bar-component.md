---
'@lh-ui/wxapp': minor
---

新增 `lh-index-bar` 索引栏组件（新组件族批次 1 收尾件，三件套）：

- **组件**：`lh-index-bar`（侧栏 + 自渲染 scroll-view）+ `lh-index-bar-group`
  （锚点分组，prop `index`；锚点 id 供 scroll-into-view 定位）+
  `lh-index-bar-item`（普通条目，`disabled`）
- **能力**：点击 / 触摸侧栏定位分组（`scroll-into-view` 锚点定位）、
  `bindscroll` 驱动 scroll-spy 激活联动（锚点度量经 createSelectorQuery
  组件作用域，视口 rect 换算回内容相对偏移）、激活索引高亮
  （`highlight-color`）、`item` 插槽、触摸提示气泡
- scroll-spy 换算（`resolveActiveIndex`）与触摸换算（`hitIndexBar`）消费
  share core 纯逻辑；demo 页（app.json 登记）与 docs 页同步登记；
  单测 10 例（视图状态映射 + 侧栏索引项构建 + properties 默认值）
