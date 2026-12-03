# Progress 进度条

展示操作进度：线性轨道 + 百分比文字。

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 16px; padding-top: 12px;">
    <div class="lh-progress">
      <div class="lh-progress__bar" style="height: 6px;">
        <div class="lh-progress__bar-inner" style="width: 30%; background-color: var(--lh-primary-color);"></div>
      </div>
      <div class="lh-progress__text">30%</div>
    </div>
    <div class="lh-progress">
      <div class="lh-progress__bar" style="height: 6px;">
        <div class="lh-progress__bar-inner" style="width: 100%; background-color: var(--lh-success-color);"></div>
      </div>
      <div class="lh-progress__text">100%</div>
    </div>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

```xml
<lh-progress percentage="30"></lh-progress>
<lh-progress percentage="60"></lh-progress>
<lh-progress percentage="100"></lh-progress>
```

## 状态

```xml
<lh-progress percentage="80" status="success"></lh-progress>
<lh-progress percentage="70" status="warning"></lh-progress>
<lh-progress percentage="50" status="exception"></lh-progress>
```

`percentage` 达到 100 时自动视为 `success`。

## 自定义颜色与线宽

```xml
<lh-progress percentage="45" color="#6a8eff"></lh-progress>
<lh-progress percentage="45" stroke-width="12"></lh-progress>
```

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| percentage | 进度百分比（0-100，自动钳制） | number | `0` |
| type | 类型（`circle` 端上降级为 `line`） | string | `line` |
| status | 状态（`normal` / `success` / `warning` / `exception`） | string | `normal` |
| color | 进度条颜色（字符串；函数形态端上不支持） | string | — |
| stroke-width | 线条宽度（px） | number | `6` |
| width | circle 画布宽度（line 形态不消费） | number | `126` |
| show-text | 展示文字 | boolean | `true` |

::: tip 端内降级
小程序模板不支持 SVG，`type="circle"` 降级为 line 渲染（与 uniapp 小程序端一致）；
自定义文字格式化（`format`）与函数颜色（`color`）因数据绑定不能传函数而不支持。
:::
