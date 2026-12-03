---
'@lh-ui/wxapp': minor
---

新增布局与基础组件 9 项（13 个目录，对齐 share core 契约与 uniapp 粒度）：Divider（text prop 为端内文案形态）、Space、Grid（lh-row/lh-col，CSS Grid + virtualHost，响应式断点与 gutter 暂缓）、Layout 家族（layout/header/aside/main/footer，纯容器 + shared 隔离复用样式）、Avatar（fit 映射 `<image mode>`，失败回退链）、Badge、Card（loading 骨架行）、Empty（iconfont 插画兜底）、Image（wx.previewImage 预览、原生 lazy-load）。

布局类组件（space/row/col/layout 家族）json 追加 `virtualHost: true`——flex/grid 子项语义要求宿主节点虚拟化，registry 测试反向断言该清单。

修复 kebab 键归一缺失的一类潜在运行时 bug：properties 的 kebab-case 键（`label-position` / `model-value` / `close-on-click-modal` / `active-text` / `open-type` 等）未转 camelCase 即传入 logic 层，导致 lh-input float label 永不浮起、lh-radio 永不显示选中、lh-dialog 点遮罩关不掉、lh-switch 文案失效、lh-button 的 open-type 从未透传（单测直传 camelCase 掩盖了全部五处）。新增 `src/utils/props.ts` 的 `normalizePropsKeys` 并在组件层统一接线。

docs 基建：新增 `build:docs-styles` 管线（净化 WXSS 复用为模拟器样式，`page` 作用域映射 `.sim-frame`），全站 16 个内容页补齐真实类名模拟器；sidebar 重组为 8 组；guide 新增端差异 / 平台能力与验证 / 常见问题三页。
