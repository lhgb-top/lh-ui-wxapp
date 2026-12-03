---
'@lh-ui/wxapp': minor
---

新增 `lh-circle-progress` 进度环组件（新组件族批次 2）：canvas 2d 形态渲染
轨道圆 + 进度弧（小程序模板不支持 SVG，绘制收口在 share core 的
drawCircleTrack / drawCircleArc，取上下文方式与 lh-chart 一致：SelectorQuery
`.node()` + dpr 后备存储 + ctx.scale），环内文案用绝对定位 view 覆盖
（lh-circle-progress__text，默认取整百分号）。视图状态映射 / 钳制 / 颜色
归一 / 无障碍属性全部消费 `@lh-ui/share` core/circle-progress 纯函数
（clampPercent / formatCircleText / getCircleProgressClassNames /
getCircleProgressAria / resolveCircleColors），wxml 无法调函数，文案 / 类名 /
aria 由 logic 层 createLhCircleProgressViewState 预算后直传模板。支持
渐变色组（数组首尾作 canvas 线性渐变端点）、size / stroke-width 尺寸、
track-color 轨道色、clockwise 逆时针、start-angle 起始角（12 点钟为 0、
顺时针为正）、show-text=false（--no-text 修饰隐藏文案覆盖层）、linecap
描边端点形状、label 无障碍可达名称。color / track-color 未传时回退与
share styles 令牌同源的字面量色板（canvas 不能消费 var(--lh-*) token）。
format 为函数属性，小程序不支持，本端不实现（使用方自行覆盖 text 值）。
纯受控、无事件、无内部态，十个属性任一变化经 observers 联动重算视图状态
并按 wx.nextTick 合流重绘（size 变化时重建 canvas 后备存储）。含 demo 页
（pages/circle-progress，app.json 已登记）+ docs 页（含 SVG 模拟器）+
侧边栏「新组件族」条目 + registry 工厂映射 + 24 例单测。
