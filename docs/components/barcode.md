# Barcode 条形码

条形码展示：文本经 share core 的自研编码器（CODE128 A/B/C 子集自动
择优 + 加权和 mod 103 校验位；EAN-13 含 L/G/R 三套编码与校验位，
**零第三方依赖**，标准数据自研实现）编码为模块位数组后绘制在 canvas
上，服务商品标签、票据、扫码场景。纯受控、无事件：渲染完全由 `value`
驱动。

> **平台差异（登记）**：本端为 **canvas 2d 形态**——小程序模板不支持
> SVG（share barcode styles 的 SVG 形态面向 web 端），模块位数组由
> share core 的 `encodeBarcode` 产出后，经 `drawBarcodeToCanvas` 直接
> 绘制在 `<canvas type="2d">` 上（取上下文方式与 lh-qrcode 一致：
> SelectorQuery `.node()` + dpr 后备存储）；画布宽度 = 模块数 × 2px
> （整数模块宽保证条纹边缘清晰可扫描）。**空态 / 编码失败降级**：空
> `value` 或编码失败（CODE128 超 ASCII / EAN13 校验位不匹配）时组件层
> `try/catch` 守卫，清空画布并告警，不阻塞渲染。

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 12px 0;">
    <div style="width: 238px; height: 64px; background: #FFFFFF; position: relative;">
      <div style="position: absolute; left: 20px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 24px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 30px; top: 0; width: 4px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 38px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 44px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 50px; top: 0; width: 4px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 58px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 66px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 72px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 78px; top: 0; width: 4px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 88px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 94px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 100px; top: 0; width: 4px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 108px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 116px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 122px; top: 0; width: 4px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 130px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 140px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 146px; top: 0; width: 4px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 154px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 160px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 172px; top: 0; width: 4px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 182px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 188px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 194px; top: 0; width: 4px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 202px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 212px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
    </div>
    <div style="font-family: ui-monospace, Menlo, Consolas, monospace; font-size: 12px; color: #1F1F1F; letter-spacing: 1px;">lh-ui</div>
    <div style="font-size: 12px; line-height: 1.8; color: #4E5969;">
      <div>value：<code>lh-ui</code>（CODE128 自动择优 A/B/C 子集）</div>
    </div>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准（上图仅结构示意）</p>

## 基础用法

`value` 为编码内容（CODE128 支持 ASCII 0-127，自动择优 A/B/C 子集）：

```xml
<lh-barcode value="lh-ui-2026" />
```

## EAN-13

`type="EAN13"` 时 `value` 为 12 或 13 位数字：12 位自动补校验位，
13 位校验失败抛错降级（空态，不阻塞渲染）：

```xml
<lh-barcode value="690123456789" type="EAN13" show-text="{{true}}" />
```

## 可读数字

`show-text` 在条码下方渲染可读文字（EAN-13 为补全校验位的 13 位数字，
CODE128 为原文），等宽字体由 styles 令牌承载：

```xml
<lh-barcode value="lh-ui" show-text="{{true}}" />
```

## 条高与静区

`height` 为条高 px（canvas 高度，默认 64），`margin` 为左右静区模块数
（默认 10）：

```xml
<lh-barcode value="lh-ui" height="{{80}}" margin="{{6}}" />
```

## 前景 / 背景色

`color` 为条色、`bg-color` 为底色。canvas 不能消费 `var(--lh-*)`
令牌，未传时回退与 share styles 令牌同源的字面量色板：

```xml
<lh-barcode value="lh-ui" color="#B87800" bg-color="#F5F0E8" />
```

## 空态 / 编码失败

空 `value` 或编码失败（CODE128 含中文等超 ASCII 字符 / EAN13 校验位
不匹配）时，组件清空画布并告警，不抛错：

```xml
<lh-barcode value="" />
```

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| value | 编码内容（EAN13 为 12 或 13 位数字） | string | `''` |
| type | 编码制式（`CODE128` / `EAN13`） | string | `'CODE128'` |
| height | 条高 px（canvas 高度） | number | `64` |
| margin | 左右静区模块数 | number | `10` |
| color | 前景色（条色，未传走回退深色 `#1D2129`） | string | `''` |
| bg-color | 背景色（未传走回退浅色 `#FFFFFF`） | string | `''` |
| show-text | 底部可读数字 | boolean | `false` |

## 无障碍

根节点 `aria-role="img"` + `aria-label` 可达名称（未传文案时以 `value`
兜底）。组件无事件产出。
