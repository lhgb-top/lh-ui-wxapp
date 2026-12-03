---
'@lh-ui/wxapp': patch
---

### 运行时修复批（M-w11 批次一）

修复清查发现的视口度量类高危 bug 与若干一致性缺陷（均被「单测直传
viewportHeight / 手工 Date」掩盖，本轮一并补回归测试）：

- **lh-virtual-list**：`viewportHeight` 从未被写入，`computeRange` 拿 0
  视口退化成只渲染约 4 项（列表下半部永久空白）。数值型 `height` prop
  先行兜底 + `ready` 生命周期用 `measureRect` 校准；`height` 变化重置兜底。
- **lh-table**：虚拟模式视口度量从 `attached` 移到 `ready`（违反
  `measure.ts` 自身「度量须在 ready 之后」红线，attached 度量必落空），
  度量前以数值 `height` / `max-height` 兜底；筛选面板度量失败改为自动
  关闭（原状态：全屏遮罩在、面板不可见）；`onBodyScroll` 帧级合并
  （`wx.nextTick`，去抖全量重算）。
- **lh-tree**：`onScroll` 补 scrollTop 相等性守卫（与 virtual-list / table
  同口径）；`virtual-height` 非正值经 `clampViewportHeight` 净化，不再走
  0 视口退化窗口。
- **lh-calendar**：`buildViewState` 补 `initialized` 守卫（防 attached 前
  observer 渲染「公元 0 年」面板）；`model-value` 容错解析（`Date` /
  时间戳 / `yyyy-MM-dd`[ `HH:mm`] 字符串，wxml 绑定会序列化 Date），
  选中态与回显文案同步走该解析，无法识别的值回退「今天」锚点——已登记
  端内降级（对齐 date-picker 的 P-08 口径）。
- 测试加固：`getViewportFallback` / `getTableViewportFallback` /
  `clampViewportHeight` / `normalizeCalendarDate` 纯函数断言 + 退化窗口
  与序列化受控值回归锚点；`wx.nextTick` 全局声明补齐。
