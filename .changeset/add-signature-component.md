---
'@lh-ui/wxapp': minor
---

新增 `lh-signature` 签名组件（新组件族批次 3）：canvas 2d 触控笔迹，
笔迹由 share core/signature 纯函数驱动——touchmove 经
`drawSmoothSegment` 增量绘制（二次贝塞尔平滑），undo 走快照
（`pushStroke` / `undoStroke` / `isSnapshotEmpty`）+ 整体重绘
（`redrawSnapshot`），橡皮擦经 `globalCompositeOperation`
`destination-out` 合成擦除（share redrawSnapshot 无擦除语义，端侧
包一层 redrawSignature：普通笔画 source-over、橡皮擦笔画
destination-out 回放）。canvas 宽 100%、高 = height px（默认 200），
取上下文与 lh-qrcode / lh-circle-progress 同口径（SelectorQuery
`.node()` + dpr 后备存储 + ctx.scale），触点换算用画布布局偏移
（fields rect）。 props：pen-color 笔色、line-width 线宽（默认 3）、
background-color 背景色、disabled 禁用、guideline 辅助基准线、
height 画布高度、eraser 橡皮擦模式（canvas 不能消费 var(--lh-*)
token，色值未传回退与 share styles 令牌同源的字面量色板）。事件：
start / signing / end（detail: point {x, y}，画布坐标）；导出
`toDataURL(type?, quality?)` 走 wx.canvasToTempFilePath 异步导出
（canvas 2d 无同步 toDataURL，差异基于本仓命令式服务回调口径），
结果经 `export` 事件传回 { url, tempFilePath }，失败告警不抛错。
方法：toDataURL / clear / undo / isEmpty（使用方经 selectComponent
调用）。七个属性任一变化经 observers 联动重算视图状态并按
wx.nextTick 合流重绘（height 变化时重建 canvas 后备存储）。含 demo
页（pages/signature，app.json 已登记）+ docs 页（含模拟器块）+
侧边栏「新组件族」条目 + registry 工厂映射 + 单测（30 条）。
