---
'@lh-ui/wxapp': minor
---

### M-w12 统计图批：新增 lh-chart 组件（零第三方图表库）

家族首个统计图组件，canvas 2d 手写渲染（禁 ECharts / F2 / uCharts 等
运行时依赖），数据契约与刻度 / 几何 / 命中检测走本次同步新增的 share
`core/chart` 纯函数底座（见 share changeset chart-core）。

**新增组件**（`src/components/lh-chart/`，逻辑层引 share core 真源）：

- **五图型**：`type="line|area|bar|pie|donut"` 单组件收口（uCharts 式 type +
  data 范式）：折线 / 面积（直线或单调三次贝塞尔平滑）、柱状（分组并排 /
  `stack` 堆叠，正负值锚 0 基线）、饼图 / 环图（`donut` 内半径缺省 0.6）。
- **canvas 2d**：`<canvas type="2d">` + dpr 缩放（防字体模糊）+ Path2D
  消费 share 几何的 SVG path 字符串（与 web 端同构）；入场动画 450ms
  （柱生长 / 折线描画 / 面积淡入 / 扇区扫描，`animated` 可关）。
- **触摸交互**：canvas hit-test（最近邻 / 区间 / 极坐标）+ WXSS view
  浮层 tooltip（折线按类目显示全部系列，饼图带占比百分比）；抬手触发
  `select` 事件（`{ label, seriesName, value, x, y }`）。
- **图例**：WXSS 图例点击切换系列 / 扇区显隐，自动重绘（隐藏后色板位置经
  originIndex 保持稳定；pie/donut 图例语义为扇区 labels）。
- **主题取色**：几何颜色为 `var(--lh-chart-series-N)` token 字符串
  （WXSS 级联自动跟随明暗主题）；canvas 绘制前经隐藏探针视图的
  computedStyle 解析为具体颜色，失败回退同源色板（探针 API 支持度 =
  P0 真机验证项）。
- **空数据态**：无系列 / 数据全空 / 图例全隐时渲染占位文案，canvas
  节点按需重建。
- **单测**：tests/chart.spec.ts（端侧 logic + mock ctx 渲染断言）+
  registry FACTORIES / 默认值断言 / wxml 静态类名守卫（新增
  `__probe` 补丁经 build-styles.mjs 注入并按红线 2 例外口径登记）。

**配套**：`src/index.ts` 登记 + 工厂导出、demo 页（app.json +1 页）、
docs 页（带端内降级登记）、build-styles.mjs 增 chart 探针补丁（M-w12
同源登记）；Skyline 渲染引擎下 canvas 2d 支持度列为真机回归项。
