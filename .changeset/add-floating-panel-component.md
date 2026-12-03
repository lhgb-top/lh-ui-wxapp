---
'@lh-ui/wxapp': minor
---

新增 `lh-floating-panel` 悬浮面板组件（新组件族批次 3）：fixed 底部
吸附面板，锚点几何全部消费 share core/floating-panel 纯函数——
`normalizeAnchors`（百分比按视口高度换算 px + 升序去重，空列表回退
默认 [60, '40%']）、`computeDragHeight`（拖拽跟手 + 钳制锚点区间）、
`resolveSnapIndex`（松手吸附最近档位）、`anchorHeightAt`（档位取高）、
`getFloatingPanelClassNames` / `getContentDraggableClass` /
`getFloatingPanelAria` / `resolveFloatingPanelProps`（类名 / 无障碍 /
契约归一）。root 节点 position: fixed 由 share styles
`.lh-floating-panel` 提供（bottom: 0、left/right: 0），高度由内联
style 承载，拖拽中叠加 --dragging 关闭过渡跟手，safe-area-inset-bottom
（默认 true）叠加 --safe-area 底部留白。触控拖拽基于小程序 touch
事件（无 pointer）：头部把手区（header slot 默认渲染 __handle）始终
可拖，content-draggable（默认 true）时内容区整体可拖（模板 wx:if
双分支，false 时为纯滚动容器）。视口高度取
wx.getWindowInfo().windowHeight（getSystemInfoSync 兜底）。受控优先：
model-value 变化即重算面板高度；松手后回写受控档位（setData 回写 +
triggerEvent update:model-value 双通道，switch 同款口径）并广播
change（detail: {index}）与 heightChange（detail: {height}）。
props：anchors（默认 []，logic 层回退默认锚点）、model-value（默认 0）、
content-draggable、safe-area-inset-bottom、disabled（禁拖，叠加
--disabled）。含 demo 页（pages/floating-panel，app.json 已登记）+
docs 页（含模拟器块）+ 侧边栏「新组件族」条目 + registry 工厂映射 +
单测（22 条）。
