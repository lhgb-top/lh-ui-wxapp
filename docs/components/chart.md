# Chart 统计图

轻量统计图组件：折线 / 面积 / 柱状 / 饼图 / 环图五态合一，canvas 2d 手写渲染、
零第三方图表库依赖。刻度计算、几何与命中检测走 share 的框架无关纯函数底座
（`core/chart`），同一份几何产出未来 web 端可直接渲染 SVG。

<div class="sim-frame">
  <div style="display: flex; align-items: flex-end; gap: 10px; height: 120px; padding: 12px 4px 0;">
    <div style="flex: 1; height: 45%; background-color: var(--lh-primary-color); border-radius: 2px 2px 0 0;"></div>
    <div style="flex: 1; height: 80%; background-color: var(--lh-primary-color); border-radius: 2px 2px 0 0;"></div>
    <div style="flex: 1; height: 62%; background-color: var(--lh-primary-color); border-radius: 2px 2px 0 0;"></div>
    <div style="flex: 1; height: 95%; background-color: var(--lh-primary-color); border-radius: 2px 2px 0 0;"></div>
    <div style="flex: 1; height: 70%; background-color: var(--lh-primary-color); border-radius: 2px 2px 0 0;"></div>
    <div style="flex: 1; height: 88%; background-color: var(--lh-primary-color); border-radius: 2px 2px 0 0;"></div>
    <div style="flex: 1; height: 55%; background-color: var(--lh-primary-color); border-radius: 2px 2px 0 0;"></div>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准（上图仅结构示意）</p>

## 基础用法

`type` 切换图型，`data` 为 `{ labels, series }` 结构（uCharts 同构形态）：

```xml
<!-- 折线 -->
<lh-chart
  type="line"
  data="{{ chartData }}"
  bind:select="onSelect"
></lh-chart>

<!-- 柱状（stack 堆叠） -->
<lh-chart type="bar" data="{{ chartData }}"></lh-chart>
<lh-chart type="bar" data="{{ chartData }}" stack></lh-chart>

<!-- 面积 -->
<lh-chart type="area" data="{{ chartData }}"></lh-chart>

<!-- 饼图 -->
<lh-chart type="pie" data="{{ pieData }}"></lh-chart>

<!-- 环图（或 pie + inner-radius） -->
<lh-chart type="donut" data="{{ pieData }}"></lh-chart>
```

```js
Page({
  data: {
    chartData: {
      labels: ['周一', '周二', '周三', '周四'],
      series: [
        { name: '访问量', data: [120, 200, 150, 80] },
        { name: '下单量', data: [60, 90, 70, 40] },
      ],
    },
    pieData: {
      labels: ['青花瓷', '松花绿', '藤黄', '朱砂'],
      series: [{ name: '工艺占比', data: [35, 25, 20, 20] }],
    },
  },
  onSelect(event) {
    // { label, seriesName, value, x, y }
    console.log(event.detail)
  },
})
```

## 折线平滑

`smooth` 走单调三次贝塞尔（Fritsch–Carlson，单调数据不过冲）：

```xml
<lh-chart type="line" data="{{ chartData }}" smooth></lh-chart>
```

## 堆叠

`stack` 让柱状 / 面积按类目堆叠（负值按 0 计入堆叠；需正负对比请用分组形态）：

```xml
<lh-chart type="bar" data="{{ chartData }}" stack></lh-chart>
<lh-chart type="area" data="{{ chartData }}" stack></lh-chart>
```

## 环图

`type="donut"`（内半径缺省 0.6），或 `type="pie"` 配 `inner-radius`（0-1 比例）：

```xml
<lh-chart type="donut" data="{{ pieData }}"></lh-chart>
<lh-chart type="pie" data="{{ pieData }}" inner-radius="0.6"></lh-chart>
```

## 交互

- **触摸 tooltip**：触摸 / 拖动图表命中数据点，弹出 WXSS 浮层提示；柱状显示
  单系列值，折线按类目显示全部系列（十字线口径），饼图显示扇区值与占比。
  抬手时触发 `select` 事件（`detail: { label, seriesName, value, x, y }`）。
- **图例**：点击图例项切换系列（柱 / 折线）或扇区（饼图）显隐，自动重绘。
- **入场动画**：`animated` 控制柱生长 / 折线描画 / 扇区扫描（canvas
  requestAnimationFrame，450ms）。

```xml
<lh-chart type="line" data="{{ chartData }}" animated="{{ false }}"></lh-chart>
```

## 空数据态

无系列或数据全空时渲染占位文案（`empty-text` 缺省「暂无数据」）：

```xml
<lh-chart type="line" data="{{ emptyData }}" empty-text="暂无统计数据"></lh-chart>
```

```js
emptyData: { labels: [], series: [] }
```

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| type | 图型（`bar` / `line` / `area` / `pie` / `donut`） | string | `line` |
| data | 数据（`{ labels?: string[], series: { name, data: number[], color? }[] }`） | object | `{ series: [] }` |
| height | 画布高度（px，宽度跟随容器） | number | `320` |
| animated | 入场动画 | boolean | `true` |
| show-legend | 显示图例（可点击切换显隐） | boolean | `true` |
| show-tooltip | 触摸提示层 | boolean | `true` |
| smooth | line 折线平滑 | boolean | `false` |
| stack | bar / area 堆叠形态 | boolean | `false` |
| inner-radius | pie 内半径比例（0 实心 / 0.6 环图；donut 缺省 0.6，与本属性就低） | number | `0` |
| empty-text | 空数据态文案 | string | — |

## Events

| 事件 | 说明 | 回调参数 |
| --- | --- | --- |
| select | 触摸命中数据点抬手时触发 | `{ label, seriesName, value, x, y }` |

::: tip 端内降级
- 小程序模板不支持 SVG：share 的 chart 样式源面向 web SVG 形态，本端用
  `<canvas type="2d">` + Path2D 消费同一份几何产出（跨端同构）。
- canvas 无法直接读取 CSS 变量：主题色（明暗 / 预设）经隐藏探针视图的
  computedStyle 解析为具体颜色，解析失败回退同源色板。
- `--lh-chart-bar-radius` 柱体圆角令牌 v1 不参与 canvas 绘制（柱体直角）。
- Skyline 渲染引擎下 canvas 2d 的支持度需真机回归；建议 WebView 模式使用。
:::
