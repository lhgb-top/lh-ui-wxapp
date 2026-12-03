---
'@lh-ui/wxapp': minor
---

新增 `lh-qrcode` 二维码组件（新组件族批次 2 末件）：canvas 2d 形态渲染，
编码器为**自研纯 JS**（share core/qrcode，实现完整 ISO/IEC 18004 链路：
UTF-8 字节模式 → Reed-Solomon 纠错分块 → 交织 → 函数图形 → 8 种掩码
惩罚择优 → 格式信息与版本信息 BCH，版本 1-40 全支持），**零第三方依赖**。
矩阵经 share `encodeQrcode` 产出后由 `drawQrcodeToCanvas` 直接绘制在
`<canvas type="2d">` 上（小程序模板不支持 SVG，取上下文方式与 lh-chart /
lh-circle-progress 一致：SelectorQuery `.node()` + dpr 后备存储 +
ctx.scale），wxml 无法调函数，画布尺寸 / 无障碍标签由 logic 层
createLhQrcodeViewState 预算后直传模板。支持 level 纠错级别（L/M/Q/H）、
version 固定版本（0 = 自动选最小可容纳）、margin 静默区、color / bg-color
前景背景色（未传回退与 share styles 令牌同源的字面量色板，canvas 不能
消费 var(--lh-*) token）、size 画布尺寸、label 无障碍可达名称
（未传取 value 兜底）。空 value 与超容量（encodeQrcode 抛错）经组件层
try/catch 守卫降级空态：清空画布（clearRect）并告警，不阻塞渲染。
纯受控、无事件、无内部态，八个属性任一变化经 observers 联动重算视图状态
并按 wx.nextTick 合流重绘（size 变化时重建 canvas 后备存储）。含 demo 页
（pages/qrcode，app.json 已登记）+ docs 页（含模拟器块）+ 侧边栏
「新组件族」条目 + registry 工厂映射 + 单测。
