---
'@lh-ui/wxapp': minor
---

修复 message/loading 宿主组件样式断供：挂载点组件此前不在 build-styles 组件扫描范围，宿主 wxss 从未生成，demo 里消息与加载遮罩无样式渲染。现由净化管线产出 lh-message-host.wxss / lh-loading-host.wxss 并纳入 verify:wxss 门禁（build-styles / verify-wxss 与 uniapp 三仓同步）。

补齐 lh-config-provider 四件套：新增 logic.ts / types.ts（getLhConfigProviderClasses 纯函数），组件 options 改引 logic 层，与其余组件接线一致；新增 config-provider / loading 独立 demo 页。
