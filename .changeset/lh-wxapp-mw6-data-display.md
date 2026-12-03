---
'@lh-ui/wxapp': minor
---

新增数据展示组件批 9 个目录（M-w6，对齐 share core 契约与 uniapp 粒度）：Statistic（精度 + 千位分隔 + 超大数字符串路径不丢精度）、Timeline / Timeline-item（relations 父子联动：alternate 交替侧与末项去轴线由容器下发，替代 uniapp 的 provide/inject）、Descriptions（span 归一换行 + 末行补位，内联 flex 百分比行布局）、Skeleton / Skeleton-item（loading 门控默认插槽，avatar 占位与 shimmer 动画）、Alert（语义图标 iconfont + closable 内置隐藏与 close 事件）、Progress（line 形态，circle 端内降级、百分比钳制与 100 自动 success、状态色/自定义色）、Spinner（小程序端 view + border 三边着色圆环，尺寸经 share LH_SPINNER_SIZE_PX 映射内联）。

构建期组件内联 wxss 补丁机制（AGENTS.md 红线 2 已登记例外）：`build-styles.mjs` 新增 `COMPONENT_WXSS_PATCHES`，目前仅注入 spinner 的 `.lh-spinner__ring` + `@keyframes lh-spinner-ring-rotate`（share spinner 样式源只覆盖 H5 SVG 环，与 uniapp 小程序端 SFC 内联样式同构）；同步新增 SCSS_NAME_ALIASES 的 timeline-item / skeleton-item → 父级 scss 别名（wxapp 无组件间样式引用机制）。两处均在 wxapp 与 uniapp 两仓脚本头完成同源登记。

端内差异登记：progress 的 color（函数）与 format（函数）wxml 数据绑定不可传、alert 的 title/close 具名插槽、skeleton 的逐行具名插槽、descriptions 的逐项作用域插槽均不支持，docs 各页已注明。demo 新增 7 页（timeline / skeleton 页内含子组件演示），docs 新增 7 页并挂入「数据展示」导航组。

修复 share core 契约漂移一处：`getInputWrapperModifiers` 的 Pick 参数已扩展 `labelPosition`，lh-input 的 wrapper 类计算补传该字段（share 仓 lib 产物更新后暴露，typecheck 捕获）。

测试基建：新增 `tests/runtime-smoke.spec.ts`——模拟小程序 Component 运行时（properties 默认值注入 / attached / observers 按观察键调度 / setData 只对实际变化的键重触发 / triggerEvent / relations 节点联动），对全部 34 个组件工厂跑完整胶水链路，覆盖纯函数单测的盲区（含 timeline relations 的 alternate 交替侧与末项下发、alert close 事件产出）。
