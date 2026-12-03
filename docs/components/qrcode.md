# Qrcode 二维码

二维码展示：文本经自研纯 JS 编码器（完整 ISO/IEC 18004 链路：UTF-8 字节
模式 → Reed-Solomon 纠错 → 8 种掩码择优 → 格式 / 版本信息，版本 1-40
全支持，**零第三方依赖**）编码为模块矩阵后绘制在 canvas 上，服务网址
分享、票据、登录码等场景。纯受控、无事件：渲染完全由 `value` 驱动。

> **平台差异（登记）**：本端为 **canvas 2d 形态**——小程序模板不支持
> SVG（share qrcode styles 的 SVG / img 形态面向 web 端），模块矩阵由
> share core 的 `encodeQrcode` 产出后，经 `drawQrcodeToCanvas` 直接绘制
> 在 `<canvas type="2d">` 上（取上下文方式与 lh-chart / lh-circle-progress
> 一致：SelectorQuery `.node()` + dpr 后备存储）；wxml 无法调函数，画布
> 尺寸 / 无障碍标签由 logic 层 `createLhQrcodeViewState` 预算后直传模板。
> **空态 / 超容量降级**：空 `value` 或文本超出 v40-H 容量（编码器抛错）
> 时组件层 `try/catch` 守卫，清空画布（`clearRect`）并告警，不阻塞渲染。

<div class="sim-frame">
  <div style="display: flex; align-items: flex-start; gap: 24px; padding: 12px 0;">
    <div style="width: 120px; height: 120px; background: #FFFFFF; border: 1px solid #E5E0D8; border-radius: 4px; position: relative; overflow: hidden;">
      <div style="position: absolute; inset: 8px; background:
        repeating-conic-gradient(#1D2129 0% 25%, #FFFFFF 0% 50%) 0 0/12px 12px;"></div>
      <div style="position: absolute; top: 14px; left: 14px; width: 26px; height: 26px; background: #FFFFFF; border: 6px solid #1D2129;"></div>
      <div style="position: absolute; top: 14px; right: 14px; width: 26px; height: 26px; background: #FFFFFF; border: 6px solid #1D2129;"></div>
      <div style="position: absolute; bottom: 14px; left: 14px; width: 26px; height: 26px; background: #FFFFFF; border: 6px solid #1D2129;"></div>
      <div style="position: absolute; top: 20px; left: 20px; width: 14px; height: 14px; background: #1D2129;"></div>
      <div style="position: absolute; top: 20px; right: 20px; width: 14px; height: 14px; background: #1D2129;"></div>
      <div style="position: absolute; bottom: 20px; left: 20px; width: 14px; height: 14px; background: #1D2129;"></div>
    </div>
    <div style="flex: 1; min-width: 0; padding-top: 4px;">
      <div style="font-size: 13px; line-height: 1.8; color: #4E5969;">
        <div>value：<code>https://www.lhgb.top</code></div>
        <div>纠错级别：M（默认）</div>
        <div>版本：自动（5 字节 → v1）</div>
        <div>静默区：4 模块（spec 最小值）</div>
        <div>编码器：自研纯 JS，零第三方依赖</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准（上图仅结构示意）</p>

## 基础用法

`value` 为编码文本（UTF-8，支持中文）。纠错级别默认 `M`、版本自动选
最小可容纳、静默区默认 4 模块：

```xml
<lh-qrcode value="https://www.lhgb.top" />
```

## 纠错级别

`level` 可选 `L` / `M` / `Q` / `H`，级别越高抗污损能力越强（同内容
矩阵更密）：

```xml
<lh-qrcode value="https://www.lhgb.top" level="H" />
```

## 固定版本

`version` 为 1-40（0 = 自动选最小可容纳版本）。固定版本时小于容量的
内容也会按指定版本渲染：

```xml
<lh-qrcode value="https://www.lhgb.top" version="{{ 10 }}" />
```

## 静默区

`margin` 为静默区模块数（spec 最小值 4，默认 4）：

```xml
<lh-qrcode value="https://www.lhgb.top" margin="{{ 8 }}" />
```

## 前景 / 背景色

`color` 为模块色、`bg-color` 为底色。canvas 不能消费 `var(--lh-*)`
令牌，未传时回退与 share styles 令牌同源的字面量色板：

```xml
<lh-qrcode value="https://www.lhgb.top" color="#B87800" bg-color="#F5F0E8" />
```

## 尺寸

`size` 为画布宽高 px（默认 120），模块单元像素随尺寸等比缩放：

```xml
<lh-qrcode value="https://www.lhgb.top" size="{{ 180 }}" />
```

## 空态 / 超容量

空 `value` 或文本超出 v40-H 容量（约 1.2KB UTF-8）时，组件清空画布
并告警，不抛错：

```xml
<lh-qrcode value="" />
```

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| value | 编码文本（UTF-8 支持中文；空串 = 空态清空画布） | `string` | `''` |
| level | 纠错级别（L / M / Q / H） | `string` | `'M'` |
| version | 版本 1-40（0 = 自动选最小可容纳；非法值回退 0） | `number \| null` | `0` |
| margin | 静默区模块数（spec 最小 4；非法值回退 4） | `number \| null` | `4` |
| color | 前景色（模块色，未传走回退深色 `#1D2129`） | `string` | `''` |
| bg-color | 背景色（未传走回退浅色 `#FFFFFF`） | `string` | `''` |
| size | 画布尺寸 px（canvas 宽高） | `number \| null` | `120` |
| label | 无障碍可达名称（未传取 value 兜底） | `string` | `''` |

## 无障碍

根节点 `aria-role="img"` + `aria-label` 可达名称；`label` 提供自定义
名称（如「lh-ui 官网二维码」），未传时以 `value` 兜底。组件无事件产出。
