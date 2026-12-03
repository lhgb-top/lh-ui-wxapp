# CircleProgress 进度环

环形进度展示：轨道圆 + 进度弧 + 环内百分比文案，服务任务进度、额度用量、
加载占比等场景。纯受控、无事件：进度完全由 `model-value` 驱动。

> **平台差异（登记）**：本端为 **canvas 2d 形态**——小程序模板不支持 SVG
> （share circle-progress 的 SVG 形态面向 web 端），轨道圆与进度弧由 share
> core 的 `drawCircleTrack` / `drawCircleArc` 直接在 `<canvas type="2d">`
> 上绘制（取上下文方式与 lh-chart 一致：SelectorQuery `.node()` + dpr 后备
> 存储）；环内文案用绝对定位 view 覆盖（`lh-circle-progress__text`），
> 保证文字天然清晰。wxml 无法调函数，文案 / 类名 / 无障碍属性由 logic 层
> `createLhCircleProgressViewState` 预算后直传模板。`format` 为函数属性，
> 小程序不支持函数属性，**本端不实现**——文案格式化由使用方自行覆盖
> text 值（如slot 化或自行包一层组件），默认文案为取整百分号。

<div class="sim-frame">
  <div style="display: flex; align-items: center; gap: 24px; padding: 12px 0;">
    <svg width="120" height="120" viewBox="0 0 120 120" role="img" aria-label="进度环 60%">
      <circle cx="60" cy="60" r="57" fill="none" stroke="#EDE8E0" stroke-width="6"></circle>
      <circle
        cx="60" cy="60" r="57" fill="none" stroke="#2B4C7C" stroke-width="6"
        stroke-linecap="round" stroke-dasharray="214.9 358.1" transform="rotate(-90 60 60)"
      ></circle>
      <text x="60" y="60" text-anchor="middle" dominant-baseline="central" font-size="16" font-weight="600" fill="#1D2129">60%</text>
    </svg>
    <svg width="96" height="96" viewBox="0 0 96 96" role="img" aria-label="渐变进度环 80%">
      <defs>
        <linearGradient id="lh-sim-circle-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#2B4C7C"></stop>
          <stop offset="0.5" stop-color="#5B8C5A"></stop>
          <stop offset="1" stop-color="#C4A35A"></stop>
        </linearGradient>
      </defs>
      <circle cx="48" cy="48" r="44" fill="none" stroke="#EDE8E0" stroke-width="5"></circle>
      <circle
        cx="48" cy="48" r="44" fill="none" stroke="url(#lh-sim-circle-grad)" stroke-width="5"
        stroke-linecap="round" stroke-dasharray="221.2 276.5" transform="rotate(-90 48 48)"
      ></circle>
      <text x="48" y="48" text-anchor="middle" dominant-baseline="central" font-size="13" font-weight="600" fill="#1D2129">80%</text>
    </svg>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准（上图仅结构示意）</p>

## 基础用法

`model-value` 为 0-100 的百分比（负数 / 超百由 share `clampPercent` 钳制）：

```xml
<lh-circle-progress model-value="{{ 60 }}" />
```

## 渐变色组

`color` 传数组时首尾作渐变端点（canvas 2d 线性渐变，对角方向）：

```xml
<lh-circle-progress
  model-value="{{ 75 }}"
  color="{{ ['#2B4C7C', '#5B8C5A', '#C4A35A'] }}"
/>
```

## 尺寸 / 描边 / 自定义色

`size` 为环直径（canvas 宽高），`stroke-width` 为描边宽度；
`track-color` 自定义轨道色，未传走端内回退色（与 styles 令牌同源）：

```xml
<lh-circle-progress model-value="{{ 40 }}" size="{{ 80 }}" stroke-width="{{ 4 }}" color="#B87800" />
<lh-circle-progress model-value="{{ 90 }}" size="{{ 160 }}" stroke-width="{{ 12 }}" track-color="#D9D2C7" />
```

## 逆时针 / 起始角

`clockwise` 默认顺时针；`start-angle` 以 12 点钟方向为 0 度、顺时针为正：

```xml
<lh-circle-progress model-value="{{ 65 }}" clockwise="{{ false }}" />
<lh-circle-progress model-value="{{ 65 }}" start-angle="{{ 90 }}" />
```

## 无文案

`show-text=false` 追加 `--no-text` 修饰（WXSS 隐藏文案覆盖层）：

```xml
<lh-circle-progress model-value="{{ 55 }}" show-text="{{ false }}" />
```

## 描边端点形状

`linecap` 可选 `butt` / `round` / `square`，默认 `round`：

```xml
<lh-circle-progress model-value="{{ 70 }}" linecap="butt" />
```

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| model-value | 进度百分比 0-100（受控，钳制到 [0, 100]） | `number \| null` | `0` |
| size | 环尺寸 px（直径，canvas 宽高） | `number \| null` | `120` |
| stroke-width | 描边宽度 px | `number \| null` | `6` |
| color | 进度色：单色或渐变色数组（首尾作渐变端点；未传走回退主色） | `string \| string[]` | `''` |
| track-color | 轨道色（未传走回退轨道色） | `string` | `''` |
| clockwise | 顺时针 | `boolean` | `true` |
| start-angle | 起始角度（度，0 = 12 点钟方向，顺时针为正） | `number \| null` | `0` |
| show-text | 展示默认百分比文案 | `boolean` | `true` |
| format | 文案格式化器（**小程序不支持函数属性，本端不实现**，占位对齐契约） | `null` | `null` |
| linecap | 描边端点形状（butt / round / square） | `string` | `'round'` |
| label | 无障碍可达名称（未传取百分比文案兜底） | `string` | `''` |

## 无障碍

根节点 `aria-role="progressbar"` + `aria-valuenow` / `aria-valuemin=0` /
`aria-valuemax=100` 值域语义；`label` 提供可达名称（如「上传进度」），
未传时以百分比文案兜底。组件无事件产出。
