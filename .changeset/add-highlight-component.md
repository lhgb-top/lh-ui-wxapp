---
'@lh-ui/wxapp': minor
---

新增 `lh-highlight` 关键词高亮组件（新组件族批次 2）：把 content 按 keywords
（数组 / 单字符串两种形态）切分为命中段 / 普通段，命中段以 `lh-highlight__mark`
标记（家族令牌取色 + semibold），普通段纯文本；多关键词按长度降序最长匹配。
分段 / 命中计数 / 截断 / 大小写归一 / 无障碍标签全部消费 `@lh-ui/share`
core/highlight 纯函数（`splitByKeywords` / `countHighlightHits` /
`truncateHighlightContent` / `getHighlightClassNames` / `getHighlightAria`），
wxml 无法调函数，分段序列由 logic 层 `createLhHighlightViewState` 预算后直传
模板（`wx:for segments` + `wx:key="key"`）。支持 case-sensitive 大小写敏感、
highlight-class / highlight-style 命中样式透传、max-length 截断（截断后关键词
仍参与分段，无二次截断）、无命中 --plain 修饰。无事件、无内部态，七个属性
任一变化经 observers 联动 refresh 重算。含 demo 页（pages/highlight，
app.json 已登记）+ docs 页（含 HTML 模拟器）+ 侧边栏「新组件族」条目 +
registry 工厂映射 + 19 例单测。
