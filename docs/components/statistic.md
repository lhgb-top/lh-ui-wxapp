# Statistic 统计数值

展示统计数值：标题、前缀、精度格式化的数值与后缀。

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 16px; padding-top: 12px;">
    <div>
      <div class="lh-statistic__title">活跃用户</div>
      <div class="lh-statistic__content">
        <span class="lh-statistic__value">1,234,567</span>
      </div>
    </div>
    <div>
      <div class="lh-statistic__title">成交额</div>
      <div class="lh-statistic__content">
        <span class="lh-statistic__prefix">¥</span>
        <span class="lh-statistic__value">102,400.50</span>
        <span class="lh-statistic__suffix">万</span>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

```xml
<lh-statistic title="活跃用户" value="1234567"></lh-statistic>
<lh-statistic title="成交额" value="102400.5" precision="2" prefix="¥"></lh-statistic>
```

## 超大数

`value` 传纯数字字符串时走字符串格式化路径，超出 `Number.MAX_SAFE_INTEGER` 也不丢精度：

```xml
<lh-statistic title="雪花 ID 计数" value="9007199254740993"></lh-statistic>
```

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| title | 标题（数值上方一行） | string | — |
| value | 统计数值（字符串可承载超大数） | string / number | `0` |
| precision | 数值精度（小数位数） | number | `0` |
| separator | 千位分隔符（空串不分组） | string | `,` |
| prefix | 前缀（如 ¥） | string | — |
| suffix | 后缀（如单位） | string | — |
