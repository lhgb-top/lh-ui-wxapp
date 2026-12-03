# Chart 統計圖

輕量統計圖元件：折線 / 面積 / 柱狀 / 餅圖 / 環圖五態合一，canvas 2d 手寫渲染、
零第三方程式庫相依。刻度計算、幾何與命中偵測走 share 的框架無關純函式底座
（`core/chart`），同一份幾何產出未來 web 端可直接渲染 SVG。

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
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準（上圖僅結構示意）</p>

## 基礎用法

`type` 切換圖型，`data` 為 `{ labels, series }` 結構（uCharts 同構形態）：

```xml
<!-- 折線 -->
<lh-chart
  type="line"
  data="{{ chartData }}"
  bind:select="onSelect"
></lh-chart>

<!-- 柱狀（stack 堆疊） -->
<lh-chart type="bar" data="{{ chartData }}"></lh-chart>
<lh-chart type="bar" data="{{ chartData }}" stack></lh-chart>

<!-- 面積 -->
<lh-chart type="area" data="{{ chartData }}"></lh-chart>

<!-- 餅圖 -->
<lh-chart type="pie" data="{{ pieData }}"></lh-chart>

<!-- 環圖（或 pie + inner-radius） -->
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

## 折線平滑

`smooth` 走單調三次貝茲（Fritsch–Carlson，單調資料不過衝）：

```xml
<lh-chart type="line" data="{{ chartData }}" smooth></lh-chart>
```

## 堆疊

`stack` 讓柱狀 / 面積按類目堆疊（負值按 0 計入堆疊；需正負對比請用分組形態）：

```xml
<lh-chart type="bar" data="{{ chartData }}" stack></lh-chart>
<lh-chart type="area" data="{{ chartData }}" stack></lh-chart>
```

## 環圖

`type="donut"`（內半徑預設 0.6），或 `type="pie"` 配 `inner-radius`（0-1 比例）：

```xml
<lh-chart type="donut" data="{{ pieData }}"></lh-chart>
<lh-chart type="pie" data="{{ pieData }}" inner-radius="0.6"></lh-chart>
```

## 互動

- **觸控 tooltip**：觸控 / 拖動圖表命中資料點，彈出 WXSS 浮層提示；柱狀顯示
  單系列值，折線按類目顯示全部系列（十字線口徑），餅圖顯示扇區值與佔比。
  放開時觸發 `select` 事件（`detail: { label, seriesName, value, x, y }`）。
- **圖例**：點選圖例項切換系列（柱 / 折線）或扇區（餅圖）顯隱，自動重繪。
- **入場動畫**：`animated` 控制柱生長 / 折線描繪 / 扇區掃描（canvas
  requestAnimationFrame，450ms）。

```xml
<lh-chart type="line" data="{{ chartData }}" animated="{{ false }}"></lh-chart>
```

## 空資料態

無系列或資料全空時渲染佔位文案（`empty-text` 預設「暫無資料」）：

```xml
<lh-chart type="line" data="{{ emptyData }}" empty-text="暂无统计数据"></lh-chart>
```

```js
emptyData: { labels: [], series: [] }
```

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| type | 圖型（`bar` / `line` / `area` / `pie` / `donut`） | string | `line` |
| data | 資料（`{ labels?: string[], series: { name, data: number[], color? }[] }`） | object | `{ series: [] }` |
| height | 畫布高度（px，寬度跟隨容器） | number | `320` |
| animated | 入場動畫 | boolean | `true` |
| show-legend | 顯示圖例（可點選切換顯隱） | boolean | `true` |
| show-tooltip | 觸控提示層 | boolean | `true` |
| smooth | line 折線平滑 | boolean | `false` |
| stack | bar / area 堆疊形態 | boolean | `false` |
| inner-radius | pie 內半徑比例（0 實心 / 0.6 環圖；donut 預設 0.6，與本屬性就低） | number | `0` |
| empty-text | 空資料態文案 | string | — |

## Events

| 事件 | 說明 | 回呼參數 |
| --- | --- | --- |
| select | 觸控命中資料點放開時觸發 | `{ label, seriesName, value, x, y }` |

::: tip 端內降級
- 小程式模板不支援 SVG：share 的 chart 樣式源面向 web SVG 形態，本端用
  `<canvas type="2d">` + Path2D 消費同一份幾何產出（跨端同構）。
- canvas 無法直接讀取 CSS 變數：主題色（明暗 / 預設）經隱藏探針視圖的
  computedStyle 解析為具體顏色，解析失敗回退同源色板。
- `--lh-chart-bar-radius` 柱體圓角令牌 v1 不參與 canvas 繪製（柱體直角）。
- Skyline 渲染引擎下 canvas 2d 的支援度需真機回歸；建議 WebView 模式使用。
:::
