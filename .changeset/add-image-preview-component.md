---
'@lh-ui/wxapp': minor
---

新增 `lh-image-preview` 图片预览组件（新组件族批次 2）：**降级为
wx.previewImage 原生 API 薄壳**——免费获得原生缩放 / 滑动 / 双指能力，
web 三端自绘（portal + 手势）的形态不在本端交付。组件不渲染遮罩 /
swiper / 手势层，根视图为触发器包裹层（default slot，点击即从当前下标
打开）；同时提供 `open(index?)` / `close()` 方法（使用方经
selectComponent 调用）。下标换算（loop 取模回绕 / 边界钳制）、开合判定、
下标文案、无障碍标签、props 契约归一全部消费 `@lh-ui/share`
core/image-preview 纯函数（resolveImagePreviewIndex / isPreviewOpen /
getImagePreviewClassNames / getImagePreviewIndexText /
getImagePreviewAria / resolveImagePreviewProps），wx.previewImage 在组件
方法内调用（logic 层 buildOpenParams 只产纯参数，便于单测 mock）。
modelValue 回写走 switch 同款 setData 回写 + triggerEvent
('update:model-value') 双通道；事件 change（detail: { index }）与
close（detail: {}）。【登记降级差异】swipe-duration /
close-on-press-overlay / show-close / min-zoom / max-zoom 为 API 面对齐
占位，wx.previewImage 无对应能力，本端不生效；close() 无原生关闭 API，
置 modelValue=-1 并触发 close 事件（差异登记于 docs 平台差异章节）。
含 demo 页（pages/image-preview，app.json 已登记）+ docs 页（含
div.sim-frame 模拟器块）+ 侧边栏「新组件族」条目 + registry 工厂映射 +
27 例单测。
