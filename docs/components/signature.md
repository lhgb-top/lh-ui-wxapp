# Signature 签名

签名画布：触控笔迹经二次贝塞尔平滑（增量绘制）实时呈现，支持撤销、
清空、橡皮擦与导出临时图片，服务表单手写签名、确认回执等场景。
canvas 2d 形态，笔迹由 share core/signature 纯函数驱动。

> **平台差异（登记）**：本端为 **canvas 2d 形态**——小程序只有 touch
> 事件（无 pointer），`touches[0].clientX/Y` 为视口坐标，组件层先减去
> 画布布局偏移归一到画布坐标系（ctx 已按 dpr scale，物理像素换算由
> ctx.scale 承载，与 lh-chart / lh-qrcode 同口径）；wxml 无法调函数，
> 画布高度 / 空态 / 无障碍标签由 logic 层
> `createLhSignatureViewState` 预算后直传模板。**导出口径**：canvas 2d
> 无同步 `toDataURL`，端侧 `toDataURL(type?, quality?)` 走
> `wx.canvasToTempFilePath` 异步导出，结果经 `export` 事件传回
> `{ url, tempFilePath }`（失败告警不抛错）。

<div class="sim-frame">
  <div style="padding: 12px 0;">
    <div style="position: relative; width: 100%; height: 160px; border: 1px solid #C9CDD4; border-radius: 4px; background: #FFFFFF; overflow: hidden;">
      <div style="position: absolute; left: 12%; right: 12%; top: 60%; border-top: 1px dashed #E5E6EB;"></div>
      <div style="position: absolute; left: 14%; top: 34%; width: 30%; height: 2px; border-radius: 2px; background: #1D2129; transform: rotate(-8deg);"></div>
      <div style="position: absolute; left: 38%; top: 38%; width: 22%; height: 2px; border-radius: 2px; background: #1D2129; transform: rotate(6deg);"></div>
      <div style="position: absolute; left: 58%; top: 30%; width: 18%; height: 2px; border-radius: 2px; background: #1D2129; transform: rotate(-14deg);"></div>
      <div style="position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; color: #86909C; font-size: 14px;">
        请签名
      </div>
    </div>
    <div style="display: flex; gap: 8px; margin-top: 8px;">
      <span style="font-size: 12px; color: #4E5969;">线宽 3 · 高度 200 · 辅助线</span>
    </div>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准（上图仅结构示意）</p>

## 基础用法

默认线宽 3、画布高度 200（宽度 100% 由父容器决定）。经
`selectComponent` 调用组件方法：`undo()` 撤销、`clear()` 清空、
`isEmpty()` 判空、`toDataURL(type?, quality?)` 导出：

```xml
<lh-signature id="sig"></lh-signature>
```

```ts
const sig = this.selectComponent('#sig')
sig.undo()                      // 撤销最后一笔
sig.clear()                     // 清空画布
sig.isEmpty()                   // 是否为空
sig.toDataURL('image/png', 1)   // 异步导出 → bind:export 接收 url
```

## 辅助线

`guideline` 开启基准虚线（位于画布偏下 2/3 处，对齐中文签名习惯）：

```xml
<lh-signature guideline />
```

## 自定义笔色 / 线宽 / 背景色

canvas 不能消费 `var(--lh-*)` 令牌，未传时回退与 share styles 令牌
同源的字面量色板（笔色 `#1D2129`、背景 `#FFFFFF`）：

```xml
<lh-signature pen-color="#B87800" line-width="{{ 5 }}" background-color="#F5F0E8" />
```

## 高度

`height` 为画布高度 px（默认 200，非法值回退 200）：

```xml
<lh-signature height="{{ 120 }}" />
```

## 橡皮擦

`eraser` 开启擦除模式：后续笔画以 `destination-out` 合成擦除路径下的
既有笔迹（undo / 重绘按合成模式回放）：

```xml
<lh-signature eraser />
```

## 禁用

`disabled` 禁用绘制（叠加 `--disabled` 修饰，触控不响应）：

```xml
<lh-signature disabled />
```

## 事件

| 事件 | 说明 | detail |
| --- | --- | --- |
| `start` | 落笔（touchstart） | `{ point: { x, y } }`（画布坐标） |
| `signing` | 行笔（touchmove） | `{ point: { x, y } }` |
| `end` | 抬笔（touchend） | `{ point: { x, y } }`（最近一点） |
| `export` | `toDataURL` 导出完成 | `{ url, tempFilePath }` |

```xml
<lh-signature bind:start="onStart" bind:signing="onSigning" bind:end="onEnd" bind:export="onExport" />
```

## 方法

| 方法 | 说明 | 返回 |
| --- | --- | --- |
| `toDataURL(type?, quality?)` | 导出临时图片（异步，结果经 `export` 事件传回；type 支持 `image/png` / `image/jpeg`） | `void` |
| `clear()` | 清空画布 | `void` |
| `undo()` | 撤销最后一笔（空快照 no-op） | `void` |
| `isEmpty()` | 画布是否为空 | `boolean` |

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| pen-color | 笔色（未传走回退深色 `#1D2129`） | `string` | `''` |
| line-width | 线宽（非法值回退 3） | `number \| null` | `3` |
| background-color | 背景色（未传走回退浅色 `#FFFFFF`） | `string` | `''` |
| disabled | 禁用绘制 | `boolean` | `false` |
| guideline | 辅助基准线 | `boolean` | `false` |
| height | 画布高度 px（非法值回退 200） | `number \| null` | `200` |
| eraser | 橡皮擦模式 | `boolean` | `false` |

## 无障碍

根节点 `aria-role="img"` + `aria-label="签名"`；空态占位
`lh-signature__placeholder`（无笔迹时展示「请签名」）。组件为内部态，
无受控 prop：笔迹完全由触控驱动。
